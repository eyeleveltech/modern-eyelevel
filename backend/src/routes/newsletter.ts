import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";

const router = Router();

const subscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(255),
  source: z.string().trim().max(100).optional().default("blog-archive"),
});

router.post("/subscribe", async (req, res, next) => {
  try {
    const parsed = subscribeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        error: parsed.error.issues[0]?.message || "Invalid email address",
      });
      return;
    }

    const email = parsed.data.email.toLowerCase();

    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: {
        email,
        source: parsed.data.source,
      },
    });

    res.status(200).json({
      success: true,
      message: "You're subscribed! Thanks for staying in the loop.",
    });
  } catch (error) {
    next(error);
  }
});

export default router;
