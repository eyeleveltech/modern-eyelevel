import type { NextFunction, Request, Response } from "express";
import crypto from "node:crypto";
import { env } from "../config/env.js";
import { prisma } from "./prisma.js";

const KEY_PREFIX = "eye_recruit_live_";

export interface AuthenticatedApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  permissions: string[];
  allowedJobIds: string[];
}

declare global {
  namespace Express {
    interface Request {
      recruitmentApiKey?: AuthenticatedApiKey;
    }
  }
}

export function hashApiKey(rawKey: string): string {
  return crypto.createHash("sha256").update(rawKey, "utf8").digest("hex");
}

export function generateRecruitmentApiKey(): {
  plainKey: string;
  keyPrefix: string;
  keyHash: string;
} {
  const secret = crypto.randomBytes(24).toString("hex");
  const plainKey = `${KEY_PREFIX}${secret}`;
  const keyPrefix = `${KEY_PREFIX}${secret.slice(0, 6)}`;
  const keyHash = hashApiKey(plainKey);
  return { plainKey, keyPrefix, keyHash };
}

export function timingSafeHashEquals(aHex: string, bHex: string): boolean {
  const a = Buffer.from(aHex, "hex");
  const b = Buffer.from(bHex, "hex");
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Explicit recruitment admin authorization on top of existing JWT `requireAdmin`.
 * If `RECRUITMENT_ADMIN_EMAILS` is configured, only those emails may manage
 * applicant records and recruitment API keys.
 */
export function requireRecruitmentAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!req.admin) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const rawAllowlist = env.RECRUITMENT_ADMIN_EMAILS.trim();
  if (rawAllowlist) {
    const allowed = new Set(
      rawAllowlist
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
    );
    if (!allowed.has(req.admin.email.toLowerCase())) {
      res.status(403).json({ error: "Forbidden: recruitment admin access required" });
      return;
    }
  }

  next();
}

/**
 * Authenticates external recruitment API requests via `X-API-Key` header only.
 * Never accepts API keys in query strings or URLs.
 */
export async function requireRecruitmentApiKey(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  res.setHeader("Cache-Control", "private, no-store");

  const rawKey = req.header("X-API-Key")?.trim();
  if (!rawKey || !rawKey.startsWith(KEY_PREFIX)) {
    res.status(401).json({ error: "Missing or invalid X-API-Key" });
    return;
  }

  const computedHash = hashApiKey(rawKey);
  const record = await prisma.recruitmentApiKey.findUnique({
    where: { keyHash: computedHash },
    select: {
      id: true,
      name: true,
      keyPrefix: true,
      keyHash: true,
      permissions: true,
      allowedJobIds: true,
      expiresAt: true,
      revokedAt: true,
    },
  });

  if (!record || !timingSafeHashEquals(record.keyHash, computedHash)) {
    res.status(401).json({ error: "Invalid API key" });
    return;
  }

  if (record.revokedAt) {
    res.status(401).json({ error: "API key has been revoked" });
    return;
  }

  if (record.expiresAt && record.expiresAt <= new Date()) {
    res.status(401).json({ error: "API key has expired" });
    return;
  }

  if (!record.permissions.includes("applications:read")) {
    res.status(403).json({ error: "API key lacks applications:read permission" });
    return;
  }

  // Update lastUsedAt without blocking the response path.
  void prisma.recruitmentApiKey
    .update({
      where: { id: record.id },
      data: { lastUsedAt: new Date() },
    })
    .catch(() => undefined);

  req.recruitmentApiKey = {
    id: record.id,
    name: record.name,
    keyPrefix: record.keyPrefix,
    permissions: record.permissions,
    allowedJobIds: record.allowedJobIds,
  };

  next();
}

export function isJobAllowedForApiKey(
  apiKey: AuthenticatedApiKey,
  jobId: string | null,
): boolean {
  if (apiKey.allowedJobIds.length === 0) return true;
  if (!jobId) return false;
  return apiKey.allowedJobIds.includes(jobId);
}
