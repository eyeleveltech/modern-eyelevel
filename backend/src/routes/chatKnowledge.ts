import { Router } from "express";
import { isTrustedInternalCall } from "../lib/internalAuth.js";
import { prisma } from "../lib/prisma.js";

const router = Router();

/**
 * GET /api/internal/chat-knowledge
 * The entries that are switched on, for the website's chat. Not public.
 */
router.get("/chat-knowledge", async (req, res, next) => {
  try {
    if (!isTrustedInternalCall(req)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const entries = await prisma.chatKnowledge.findMany({
      where: { isActive: true },
      orderBy: { updatedAt: "desc" },
      select: { title: true, content: true },
    });
    res.json({ entries });
  } catch (error) {
    next(error);
  }
});

export default router;
