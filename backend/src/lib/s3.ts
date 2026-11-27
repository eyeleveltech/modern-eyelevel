import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import crypto from "node:crypto";
import path from "node:path";
import { env } from "../config/env.js";

function createS3Client(): S3Client {
  if (!env.S3_BUCKET || !env.S3_ACCESS_KEY_ID || !env.S3_SECRET_ACCESS_KEY) {
    throw new Error(
      "S3 storage is not configured. Set S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, and S3_PUBLIC_BASE_URL.",
    );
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

const MIME_TO_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/webp": ".webp",
};

export async function uploadImageBufferToS3(params: {
  buffer: Buffer;
  mimetype: string;
  originalName: string;
}): Promise<{ key: string; url: string }> {
  const client = createS3Client();
  const ext =
    MIME_TO_EXT[params.mimetype] ||
    path.extname(params.originalName).toLowerCase() ||
    ".webp";

  const baseName = path
    .basename(params.originalName, path.extname(params.originalName))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  const uniqueId = crypto.randomBytes(6).toString("hex");
  const datePrefix = new Date().toISOString().slice(0, 7);
  const key = `blog/${datePrefix}/${baseName || "image"}-${uniqueId}${ext}`;

  await client.send(
    new PutObjectCommand({
      Bucket: env.S3_BUCKET,
      Key: key,
      Body: params.buffer,
      ContentType: params.mimetype,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  const baseUrl = env.S3_PUBLIC_BASE_URL.replace(/\/$/, "");
  if (!baseUrl) {
    throw new Error("S3_PUBLIC_BASE_URL is required to construct public image URLs.");
  }

  return {
    key,
    url: `${baseUrl}/${key}`,
  };
}
