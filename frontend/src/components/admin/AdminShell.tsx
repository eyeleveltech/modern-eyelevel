"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  CalendarClock,
  FileText,
  FolderOpen,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  PenSquare,
  Users,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { AdminUserDTO, fetchCurrentAdmin, logoutAdmin } from "@/lib/blogApi";

const BLOG_NAV_ITEMS = [
  { href: "/admin", label: "Posts", icon: FileText, exact: true },
  { href: "/admin/posts/new", label: "New Post", icon: PenSquare, exact: true },
  { href: "/admin/categories", label: "Categories", icon: FolderOpen, exact: false },
  { href: "/admin/subscribers", label: "Subscribers", icon: Mail, exact: false },
];

const LEADS_NAV_ITEMS = [
  { href: "/admin/leads", label: "Leads", icon: Inbox, exact: false },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarClock, exact: false },
];

const CHAT_NAV_ITEMS = [
  { href: "/admin/chat-knowledge", label: "Chat Knowledge", icon: BookOpen, exact: false },
];

const CAREERS_NAV_ITEMS = [
  { href: "/admin/jobs", label: "Jobs", icon: Briefcase, exact: false },
  { href: "/admin/applications", label: "Applications", icon: Users, exact: false },
  { href: "/admin/recruitment/api-keys", label: "API Keys", icon: KeyRound, exact: false },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [admin, setAdmin] = useState<AdminUserDTO | null>(null);
  const [checking, setChecking] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    setChecking(true);

    fetchCurrentAdmin()
      .then((user) => {
        if (!active) return;
        setAdmin(user);
        if (isLoginPage && user) {
          router.replace("/admin");
        } else if (!isLoginPage && !user) {
          router.replace("/admin/login");
        }
      })
      .catch(() => {
        if (!active) return;
        setAdmin(null);
        if (!isLoginPage) {
          router.replace("/admin/login");
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [isLoginPage, pathname, router]);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logoutAdmin();
      setAdmin(null);
      toast.success("Signed out");
      router.replace("/admin/login");
    } catch {
      toast.error("Could not sign out cleanly");
    } finally {
      setLoggingOut(false);
    }
  }

  if (isLoginPage) {
    if (checking || admin) {
      return (
        <div className="min-h-screen bg-[#173229] text-[#F8FFE8] flex items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#E2FEA5]" />
        </div>
      );
    }
    return <>{children}</>;
  }

  if (checking || !admin) {
    return (
      <div className="min-h-screen bg-[#173229] text-[#F8FFE8] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-7 w-7 animate-spin text-[#E2FEA5]" />
        <p className="text-sm text-[#F8FFE8]/70">Verifying admin session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#173229] text-[#F8FFE8] flex flex-col md:flex-row">
      <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[#F8FFE8]/15 bg-[#122720] flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-[#F8FFE8]/15 flex items-center gap-2.5">
            <LayoutDashboard className="h-5 w-5 text-[#E2FEA5]" />
            <div>
              <p className="font-semibold text-sm tracking-wide text-[#F8FFE8]">
                EYELEVEL CMS
              </p>
              <p className="text-xs text-[#F8FFE8]/60 truncate max-w-[165px]">
                {admin.email}
              </p>
            </div>
          </div>

          <nav className="p-3 space-y-5">
            <div className="space-y-1">
              <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#F8FFE8]/40">
                Blog
              </p>
              {BLOG_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#E2FEA5] text-[#173229]"
                        : "text-[#F8FFE8]/80 hover:bg-[#253e35] hover:text-[#F8FFE8]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-1">
              <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#F8FFE8]/40">
                Leads &amp; Bookings
              </p>
              {LEADS_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#E2FEA5] text-[#173229]"
                        : "text-[#F8FFE8]/80 hover:bg-[#253e35] hover:text-[#F8FFE8]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-1">
              <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#F8FFE8]/40">
                Website Chat
              </p>
              {CHAT_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#E2FEA5] text-[#173229]"
                        : "text-[#F8FFE8]/80 hover:bg-[#253e35] hover:text-[#F8FFE8]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {admin.canManageRecruitment !== false && (
              <div className="space-y-1">
                <p className="px-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#F8FFE8]/40">
                  Careers
                </p>
                {CAREERS_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.exact
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#E2FEA5] text-[#173229]"
                          : "text-[#F8FFE8]/80 hover:bg-[#253e35] hover:text-[#F8FFE8]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </nav>
        </div>

        <div className="p-3 border-t border-[#F8FFE8]/15 space-y-1">
          <Link
            href="/blog"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#F8FFE8]/75 hover:bg-[#253e35] hover:text-[#F8FFE8] transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            <span>View Public Blog</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#F8FFE8]/75 hover:bg-red-500/20 hover:text-red-200 transition-colors disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}
