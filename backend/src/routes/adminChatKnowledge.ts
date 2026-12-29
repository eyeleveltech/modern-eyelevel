import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireAdmin } from "../middleware/auth.js";

const MAX_ENTRIES = 200;

const router = Router();
router.use(requireAdmin);

const createSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be 120 characters or fewer"),
  content: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters for the chat to use")
    .max(10_000, "Keep each entry to 10,000 characters. Split longer text into more entries."),
  isActive: z.boolean().default(true),
});

const updateSchema = z.object({
  title: createSchema.shape.title.optional(),
  content: createSchema.shape.content.optional(),
  isActive: z.boolean().optional(),
});

router.get("/chat-knowledge", async (_req, res, next) => {
  try {
    const entries = await prisma.chatKnowledge.findMany({
      orderBy: { updatedAt: "desc" },
    });
    res.json({ entries });
  } catch (error) {
    next(error);
  }
});

router.post("/chat-knowledge", async (req, res, next) => {
  try {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message });
      return;
    }
    if ((await prisma.chatKnowledge.count()) >= MAX_ENTRIES) {
      res.status(409).json({
        error: `There are already ${MAX_ENTRIES} entries. Delete or combine some first.`,
      });
      return;
    }
    const entry = await prisma.chatKnowledge.create({
      data: { ...parsed.data, updatedByName: req.admin!.name },
    });
    res.status(201).json({ entry });
  } catch (error) {
    next(error);
  }
});

router.patch("/chat-knowledge/:id", async (req, res, next) => {
  try {
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message });
      return;
    }
    const { id } = req.params;
    const { count } = await prisma.chatKnowledge.updateMany({
      where: { id },
      data: { ...parsed.data, updatedByName: req.admin!.name },
    });
    if (count === 0) {
      res.status(404).json({ error: "This entry no longer exists" });
      return;
    }
    res.json({ entry: await prisma.chatKnowledge.findUnique({ where: { id } }) });
  } catch (error) {
    next(error);
  }
});

router.delete("/chat-knowledge/:id", async (req, res, next) => {
  try {
    const { count } = await prisma.chatKnowledge.deleteMany({
      where: { id: req.params.id },
    });
    if (count === 0) {
      res.status(404).json({ error: "This entry no longer exists" });
      return;
    }
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export default router;
