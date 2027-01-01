import { Prisma } from "@prisma/client";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import multer from "multer";
import { env } from "./config/env.js";
import adminRoutes from "./routes/admin.js";
import adminChatKnowledgeRoutes from "./routes/adminChatKnowledge.js";
import adminLeadsRoutes from "./routes/adminLeads.js";
import adminRecruitmentRoutes from "./routes/adminRecruitment.js";
import applicationsRoutes from "./routes/applications.js";
import authRoutes from "./routes/auth.js";
import bookingsRoutes from "./routes/bookings.js";
import categoriesRoutes from "./routes/categories.js";
import chatKnowledgeRoutes from "./routes/chatKnowledge.js";
import jobsRoutes from "./routes/jobs.js";
import leadsRoutes from "./routes/leads.js";
import newsletterRoutes from "./routes/newsletter.js";
import postsRoutes from "./routes/posts.js";
import recruitmentV1Routes from "./routes/recruitmentV1.js";
import tiruppurRoutes from "./routes/tiruppur.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.FRONTEND_URL.split(",").map((item) => item.trim()),
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "eyelevel-blog-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/leads", leadsRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/tiruppur", tiruppurRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/v1/applications", recruitmentV1Routes);
app.use("/api/admin", adminRoutes);
app.use("/api/internal", chatKnowledgeRoutes);
app.use("/api/admin", adminLeadsRoutes);
app.use("/api/admin", adminChatKnowledgeRoutes);
app.use("/api/admin", adminRecruitmentRoutes);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    res.status(400).json({ error: err.message });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      res.status(409).json({
        error: "A record with that unique value (slug, email, or name) already exists.",
      });
      return;
    }
  }

  const message =
    err instanceof Error ? err.message : "Internal server error";
  const statusCode =
    message.includes("Only PNG, JPG, and WebP") ||
    message.includes("Only PDF, DOC, DOCX, RTF, and ODT")
      ? 400
      : 500;

  console.error("Unhandled API Error:", err);
  res.status(statusCode).json({ error: message });
});

app.listen(env.PORT, () => {
  console.log(`Eyelevel blog backend listening on port ${env.PORT}`);
});
