import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .min(1, "DATABASE_URL is required")
    .default("postgresql://eyelevel:eyelevel_dev_password@localhost:5432/eyelevel_web?schema=public"),
  ADMIN_EMAIL: z.string().email().default("admin@theeyelevelstudio.com"),
  ADMIN_PASSWORD: z.string().min(6).default("change-me-strong-password"),
  ADMIN_NAME: z.string().min(1).default("Eyelevel Admin"),
  JWT_SECRET: z
    .string()
    .min(16, "JWT_SECRET must be at least 16 characters")
    .default("dev-only-jwt-secret-change-in-production"),
  S3_ENDPOINT: z.string().optional().default(""),
  S3_REGION: z.string().default("ap-south-1"),
  S3_BUCKET: z.string().default("eyelevel-blog-assets"),
  S3_ACCESS_KEY_ID: z.string().optional().default(""),
  S3_SECRET_ACCESS_KEY: z.string().optional().default(""),
  S3_PUBLIC_BASE_URL: z.string().optional().default(""),
  RESUME_STORAGE_DRIVER: z.enum(["local", "s3"]).optional(),
  RESUME_LOCAL_STORAGE_PATH: z.string().optional().default(""),
  S3_RESUMES_BUCKET: z.string().optional().default(""),
  S3_FORCE_PATH_STYLE: z
    .string()
    .optional()
    .default("false")
    .transform((v) => v === "true"),
  FRONTEND_URL: z.string().default("http://localhost:3000"),
  REVALIDATION_SECRET: z.string().optional().default(""),
  RECRUITMENT_ADMIN_EMAILS: z.string().optional().default(""),
  INTERNAL_API_SECRET: z.string().optional().default(""),
  TIRUPPUR_SYNC_KEY: z.string().optional().default(""),
  TIRUPPUR_TEAM_URL: z.string().optional().default(""),
  // n8n hybrid webhook forwarding (server-side only; empty = SKIPPED)
  N8N_BOOKING_WEBHOOK_URL: z.string().optional().default(""),
  N8N_BUSY_WEBHOOK_URL: z.string().optional().default(""),
  N8N_CONTACT_WEBHOOK_URL: z.string().optional().default(""),
  N8N_SERVICE_LEAD_WEBHOOK_URL: z.string().optional().default(""),
  N8N_SERVICE_LEAD_WEBHOOK_SECRET: z.string().optional().default(""),
  N8N_CHAT_LEAD_WEBHOOK_URL: z.string().optional().default(""),
  N8N_CHAT_LEAD_WEBHOOK_SECRET: z.string().optional().default(""),
  N8N_FREE_WEBSITES_WEBHOOK_URL: z.string().optional().default(""),
  N8N_FREE_WEDDING_FILM_WEBHOOK_URL: z.string().optional().default(""),
  N8N_JOB_APPLY_WEBHOOK_URL: z.string().optional().default(""),
  N8N_WEBHOOK_TIMEOUT_MS: z.coerce.number().int().positive().default(10_000),
});

export const env = envSchema.parse(process.env);
