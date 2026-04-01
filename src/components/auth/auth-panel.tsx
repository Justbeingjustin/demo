"use client";

import { useState } from "react";

import { LoginForm } from "@/components/auth/login-form";
import { SignUpForm } from "@/components/auth/sign-up-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const modes = [
  { value: "login", label: "Login" },
  { value: "signup", label: "Create account" },
] as const;

export function AuthPanel({ configured }: { configured: boolean }) {
  const [mode, setMode] = useState<(typeof modes)[number]["value"]>("login");

  return (
    <Card className="w-full max-w-md bg-white/85">
      <CardHeader className="p-6 pb-0">
        <CardTitle className="text-3xl tracking-[-0.05em]">
          {mode === "login" ? "Login" : "Create account"}
        </CardTitle>
        <CardDescription className="max-w-md text-base">
          {configured
            ? mode === "login"
              ? "Sign in with your email and password."
              : "Create a new account with email and password."
            : "Add your Supabase environment variables before using auth."}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-6">
        <div className="mb-6 flex flex-nowrap rounded-full bg-black/[0.04] p-1">
          {modes.map((item) => (
            <button
              key={item.value}
              type="button"
              className={cn(
                "min-w-0 flex-1 rounded-full px-2 py-2 text-[13px] font-medium whitespace-nowrap transition sm:px-4 sm:text-sm",
                mode === item.value
                  ? "bg-white text-[var(--foreground)] shadow-sm"
                  : "text-[var(--muted-foreground)]"
              )}
              onClick={() => setMode(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {!configured ? (
          <div className="rounded-[24px] border border-amber-500/20 bg-amber-500/10 p-5 text-sm leading-6 text-amber-950">
            Populate `.env.local` from `.env.example` with your Supabase project
            URL and publishable key, then restart the dev server.
          </div>
        ) : mode === "login" ? (
          <LoginForm />
        ) : (
          <SignUpForm />
        )}
        <Separator className="my-6" />
      </CardContent>
    </Card>
  );
}
