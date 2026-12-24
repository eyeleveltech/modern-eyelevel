"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import GrowthMonster from "@/components/growth-monster/GrowthMonster";
import ScrollToTop from "@/components/utils/ScrollToTop";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const pathname = usePathname() ?? "";
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const chatEnabled = process.env.NEXT_PUBLIC_GROWTH_MONSTER_ENABLED === "true";

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTop />
        {!isAdminRoute && <WhatsAppButton />}
        {!isAdminRoute && chatEnabled && <GrowthMonster />}
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
}
