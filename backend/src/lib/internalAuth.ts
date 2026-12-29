import crypto from "node:crypto";
import type { Request } from "express";
import { env } from "../config/env.js";

/** True only for calls from our own website server, which knows INTERNAL_API_SECRET. */
export function isTrustedInternalCall(req: Request): boolean {
  const configured = env.INTERNAL_API_SECRET.trim();
  const header = req.headers["x-internal-secret"];
  if (!configured || typeof header !== "string") return false;
  const expected = Buffer.from(configured);
  const received = Buffer.from(header);
  return (
    expected.length === received.length &&
    crypto.timingSafeEqual(expected, received)
  );
}
