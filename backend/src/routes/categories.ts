import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { getPublicVisibilityFilter } from "./posts.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const visibility = getPublicVisibilityFilter();

    const [categories, groupedCounts] = await Promise.all([
      prisma.category.findMany({
        orderBy: { name: "asc" },
      }),
      prisma.post.groupBy({
        by: ["categoryId"],
        where: visibility,
        _count: { _all: true },
      }),
    ]);

    const countMap = new Map<string, number>(
      groupedCounts.map((entry) => [entry.categoryId, entry._count._all]),
    );

    res.json({
      categories: categories.map((category) => ({
        ...category,
        postCount: countMap.get(category.id) ?? 0,
      })),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
