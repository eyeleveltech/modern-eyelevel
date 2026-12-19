import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import type { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { env } from "../config/env.js";

export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

export const ALLOWED_RESUME_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".rtf",
  ".odt",
]);

export const ALLOWED_RESUME_MIMES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/rtf",
  "text/rtf",
  "application/vnd.oasis.opendocument.text",
]);

const EXT_TO_MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".rtf": "application/rtf",
  ".odt": "application/vnd.oasis.opendocument.text",
};

const LOCAL_PREFIX = "local:";
const S3_PREFIX = "s3:";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_LOCAL_STORAGE_DIR = path.resolve(__dirname, "../../storage/resumes");

export type ResumeStorageDriver = "local" | "s3";

function getActiveUploadDriver(): ResumeStorageDriver {
  if (env.RESUME_STORAGE_DRIVER) {
    if (env.NODE_ENV === "production" && env.RESUME_STORAGE_DRIVER === "local") {
      throw new Error(
        "Local resume storage is disabled in production. Configure RESUME_STORAGE_DRIVER=s3 and S3_RESUMES_BUCKET.",
      );
    }
    return env.RESUME_STORAGE_DRIVER;
  }

  // Default safely: fail closed to S3 in production, local only in dev/test.
  return env.NODE_ENV === "production" ? "s3" : "local";
}

function getLocalStorageRoot(): string {
  const configured = env.RESUME_LOCAL_STORAGE_PATH?.trim();
  const root = configured
    ? path.resolve(configured)
    : DEFAULT_LOCAL_STORAGE_DIR;
  return root;
}

function resolveSafeLocalPath(relativeKey: string): string {
  if (!relativeKey || relativeKey.includes("\0") || path.isAbsolute(relativeKey)) {
    throw new Error("Invalid resume storage key");
  }
  const root = getLocalStorageRoot();
  const resolved = path.resolve(root, relativeKey);
  const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
  if (!resolved.startsWith(rootWithSep)) {
    throw new Error("Invalid resume storage path");
  }
  return resolved;
}

function parseStoredKey(objectKey: string): {
  driver: ResumeStorageDriver;
  key: string;
} {
  if (objectKey.startsWith(LOCAL_PREFIX)) {
    return { driver: "local", key: objectKey.slice(LOCAL_PREFIX.length) };
  }
  if (objectKey.startsWith(S3_PREFIX)) {
    return { driver: "s3", key: objectKey.slice(S3_PREFIX.length) };
  }
  // Legacy unprefixed keys are always treated as S3 objects.
  return { driver: "s3", key: objectKey };
}

function createResumeS3Client(): S3Client {
  if (!env.S3_RESUMES_BUCKET) {
    throw new Error("Private resume storage is not configured (S3_RESUMES_BUCKET missing).");
  }
  if (!env.S3_ACCESS_KEY_ID || !env.S3_SECRET_ACCESS_KEY) {
    throw new Error("S3 credentials are not configured for private resume storage.");
  }

  return new S3Client({
    region: env.S3_REGION,
    ...(env.S3_ENDPOINT ? { endpoint: env.S3_ENDPOINT } : {}),
    forcePathStyle: env.S3_FORCE_PATH_STYLE,
    credentials: {
      accessKeyId: env.S3_ACCESS_KEY_ID,
      secretAccessKey: env.S3_SECRET_ACCESS_KEY,
    },
  });
}

export function sanitizeOriginalFilename(rawName: string): string {
  const base = path.basename(rawName || "resume");
  const ext = path.extname(base).toLowerCase().replace(/[^a-z0-9.]/g, "");
  const stem = path
    .basename(base, path.extname(base))
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
  return `${stem || "resume"}${ext || ""}`;
}

/**
 * Validates file extension, MIME type, size, and leading magic bytes.
 */
export function validateResumeFile(file: {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
  size: number;
}): { ok: true; ext: string; mimeType: string; safeName: string } | { ok: false; error: string } {
  if (file.size <= 0 || file.buffer.length === 0) {
    return { ok: false, error: "Resume file is empty" };
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return { ok: false, error: "Resume file exceeds maximum size of 5MB" };
  }

  const ext = path.extname(file.originalname || "").toLowerCase();
  if (!ALLOWED_RESUME_EXTENSIONS.has(ext)) {
    return { ok: false, error: "Only PDF, DOC, DOCX, RTF, and ODT resumes are allowed" };
  }

  if (!ALLOWED_RESUME_MIMES.has(file.mimetype)) {
    return { ok: false, error: "Unsupported resume MIME type" };
  }

  const head = file.buffer.subarray(0, 8);
  const validSignature = (() => {
    switch (ext) {
      case ".pdf":
        return head.subarray(0, 5).toString("ascii") === "%PDF-";
      case ".docx":
      case ".odt":
        return (
          head.length >= 4 &&
          head[0] === 0x50 &&
          head[1] === 0x4b &&
          (head[2] === 0x03 || head[2] === 0x05 || head[2] === 0x07)
        );
      case ".doc":
        return (
          head.length >= 8 &&
          head[0] === 0xd0 &&
          head[1] === 0xcf &&
          head[2] === 0x11 &&
          head[3] === 0xe0
        );
      case ".rtf":
        return head.subarray(0, 5).toString("ascii") === "{\\rtf";
      default:
        return false;
    }
  })();

  if (!validSignature) {
    return { ok: false, error: "Resume file contents do not match the declared file format" };
  }

  return {
    ok: true,
    ext,
    mimeType: EXT_TO_MIME[ext] ?? file.mimetype,
    safeName: sanitizeOriginalFilename(file.originalname),
  };
}

export async function uploadPrivateResume(params: {
  buffer: Buffer;
  ext: string;
  mimeType: string;
}): Promise<{ objectKey: string }> {
  const driver = getActiveUploadDriver();
  const datePrefix = new Date().toISOString().slice(0, 7);
  const randomKey = crypto.randomBytes(16).toString("hex");

  if (driver === "local") {
    const relativeKey = path.posix.join(datePrefix, `${randomKey}${params.ext}`);
    const fullPath = resolveSafeLocalPath(relativeKey);
    await fsp.mkdir(path.dirname(fullPath), { recursive: true, mode: 0o700 });
    await fsp.writeFile(fullPath, params.buffer, { flag: "wx", mode: 0o600 });
    return { objectKey: `${LOCAL_PREFIX}${relativeKey}` };
  }

  const client = createResumeS3Client();
  const s3Key = `resumes/${datePrefix}/${randomKey}${params.ext}`;

  await client.send(
    new PutObjectCommand({
      Bucket: env.S3_RESUMES_BUCKET,
      Key: s3Key,
      Body: params.buffer,
      ContentType: params.mimeType,
      CacheControl: "private, no-store",
    }),
  );

  return { objectKey: `${S3_PREFIX}${s3Key}` };
}

export async function deletePrivateResume(objectKey: string): Promise<void> {
  if (!objectKey) return;
  const parsed = parseStoredKey(objectKey);

  try {
    if (parsed.driver === "local") {
      const fullPath = resolveSafeLocalPath(parsed.key);
      await fsp.unlink(fullPath).catch(() => undefined);
      return;
    }

    if (!env.S3_RESUMES_BUCKET) return;
    const client = createResumeS3Client();
    await client.send(
      new DeleteObjectCommand({
        Bucket: env.S3_RESUMES_BUCKET,
        Key: parsed.key,
      }),
    );
  } catch (err) {
    console.warn("[resumeStorage] orphan cleanup failed", {
      driver: parsed.driver,
      errorName: err instanceof Error ? err.name : typeof err,
    });
  }
}

export async function getPrivateResumeStream(objectKey: string): Promise<{
  stream: Readable;
  contentType?: string;
  contentLength?: number;
}> {
  const parsed = parseStoredKey(objectKey);

  if (parsed.driver === "local") {
    const fullPath = resolveSafeLocalPath(parsed.key);
    const stat = await fsp.stat(fullPath);
    if (!stat.isFile()) {
      throw new Error("Resume file not found");
    }
    return {
      stream: fs.createReadStream(fullPath),
      contentLength: stat.size,
    };
  }

  const client = createResumeS3Client();
  const output = await client.send(
    new GetObjectCommand({
      Bucket: env.S3_RESUMES_BUCKET,
      Key: parsed.key,
    }),
  );

  if (!output.Body) {
    throw new Error("Resume object stream unavailable");
  }

  return {
    stream: output.Body as Readable,
    contentType: output.ContentType,
    contentLength: output.ContentLength,
  };
}

export async function readPrivateResumeBuffer(objectKey: string): Promise<Buffer> {
  const { stream } = await getPrivateResumeStream(objectKey);
  const chunks: Buffer[] = [];
  let total = 0;

  for await (const chunk of stream) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > MAX_RESUME_SIZE_BYTES + 1024) {
      throw new Error("Resume exceeds maximum permitted size");
    }
    chunks.push(buf);
  }

  return Buffer.concat(chunks);
}
