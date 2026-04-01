"use client";

import { useEffect, useState } from "react";
import { FolderKanban, LogOut, Menu, Settings, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  async function handleSignOut() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });
    setIsMobileOpen(false);
    router.push("/login");
    router.refresh();
  }

  const navContent = (
    <>
      <div className="pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
          Dashboard
        </p>
        <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
          Workspace
        </p>
        <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
          {email}
        </p>
      </div>

      <Separator />

      <div className="pt-6">
        <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
          Navigation
        </p>

        <nav className="grid gap-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                  active
                    ? "bg-[var(--foreground)] !text-white shadow-[0_12px_24px_-18px_rgba(10,23,36,0.65)] [&_svg]:!text-white"
                    : "text-[var(--muted-foreground)] hover:bg-black/[0.04] hover:text-[var(--foreground)]"
                )}
                onClick={() => setIsMobileOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto pt-6">
        <Separator />

        <div className="pt-6">
          <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
            Account
          </p>

          <Button
            variant="ghost"
            className="w-full justify-start rounded-xl"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-black/8 bg-[rgba(255,255,255,0.9)] backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
              Dashboard
            </p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              Workspace
            </p>
          </div>
          <button
            type="button"
            className="rounded-xl border border-black/8 bg-white/80 p-3 text-[var(--foreground)] shadow-[0_12px_30px_-24px_rgba(10,23,36,0.45)]"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="flex w-[min(84vw,22rem)] flex-col border-r border-black/8 bg-[rgba(255,255,255,0.98)] px-5 py-5 shadow-[24px_0_48px_-28px_rgba(10,23,36,0.45)]">
            <div className="mb-5 flex justify-end">
              <button
                type="button"
                className="rounded-xl p-2 text-[var(--muted-foreground)] transition hover:bg-black/[0.04] hover:text-[var(--foreground)]"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Close navigation panel"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex h-full flex-col">{navContent}</div>
          </div>
          <button
            type="button"
            className="flex-1 bg-[rgba(20,33,43,0.42)] backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close navigation menu"
          />
        </div>
      ) : null}

      <aside className="hidden border-r border-black/8 bg-[rgba(255,255,255,0.82)] backdrop-blur-xl lg:block lg:min-h-screen lg:w-72 lg:shrink-0">
        <div className="flex h-full flex-col px-5 py-6 lg:sticky lg:top-0 lg:h-screen">
          {navContent}
        </div>
      </aside>
    </>
  );
}
