"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { loginAdmin } from "@/lib/blogApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      await loginAdmin(email.trim(), password);
      toast.success("Signed in to Eyelevel CMS");
      router.replace("/admin");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid email or password";
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#173229] text-[#F8FFE8] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#F8FFE8]/15 bg-[#122720] p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-xl bg-[#E2FEA5] text-[#173229] flex items-center justify-center">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#F8FFE8]">Eyelevel Blog Admin</h1>
            <p className="text-xs text-[#F8FFE8]/65">
              Sign in to manage articles, categories, and subscribers
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-email" className="text-[#F8FFE8]/90">
              Email
            </Label>
            <Input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@eyelevelstudio.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin-password" className="text-[#F8FFE8]/90">
              Password
            </Label>
            <Input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-[#173229] border-[#F8FFE8]/20 text-[#F8FFE8] placeholder:text-[#F8FFE8]/40"
            />
          </div>

          {errorMsg && (
            <p className="text-sm text-red-300 bg-red-500/15 border border-red-400/30 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#E2FEA5] text-[#173229] hover:bg-[#d5f88c] font-semibold"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#F8FFE8]/10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-[#F8FFE8]/65 hover:text-[#E2FEA5] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
