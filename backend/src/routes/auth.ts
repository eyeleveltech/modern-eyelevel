import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { env } from "../config/env.js";
import { prisma } from "../lib/prisma.js";
import {
  AUTH_COOKIE_NAME,
  requireAdmin,
  signAdminToken,
} from "../middleware/auth.js";

function canManageRecruitment(email: string): boolean {
  const raw = env.RECRUITMENT_ADMIN_EMAILS.trim();
  if (!raw) return true;
  const allowed = new Set(
    raw
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
  );
  return allowed.has(email.toLowerCase());
}

const router = Router();

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

router.post("/login", async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid email or password format",
        details: parsed.error.flatten(),
      });
      return;
    }

    const email = parsed.data.email.toLowerCase();
    const admin = await prisma.adminUser.findUnique({ where: { email } });

    if (!admin) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const valid = await bcrypt.compare(parsed.data.password, admin.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = signAdminToken({ sub: admin.id, email: admin.email });
    res.cookie(AUTH_COOKIE_NAME, token, getCookieOptions());

    res.json({
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        canManageRecruitment: canManageRecruitment(admin.email),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.NODE_ENV === "production",
    path: "/",
  });
  res.json({ success: true });
});

router.get("/me", requireAdmin, (req, res) => {
  res.json({
    user: {
      ...req.admin,
      canManageRecruitment: req.admin
        ? canManageRecruitment(req.admin.email)
        : false,
    },
  });
});

export default router;
