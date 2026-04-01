import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getAppUrl, isSupabaseConfigured } from "@/lib/env";
import { createRouteClient } from "@/lib/supabase/route";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
      },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = credentialsSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid email and a password with at least 8 characters." },
      { status: 400 }
    );
  }

  const { supabase, applyCookies } = createRouteClient(request);
  const appUrl = getAppUrl();
  const emailRedirectTo = new URL(
    "/auth/callback",
    appUrl ?? request.nextUrl.origin
  ).toString();
  const { data, error } = await supabase.auth.signUp({
    ...parsed.data,
    options: {
      emailRedirectTo,
    },
  });

  if (error || !data.user) {
    return NextResponse.json(
      { error: error?.message ?? "Unable to create account." },
      { status: 400 }
    );
  }

  return applyCookies(
    NextResponse.json(
      {
        session: Boolean(data.session),
        requiresEmailConfirmation: !data.session,
        user: {
          id: data.user.id,
          email: data.user.email ?? parsed.data.email,
        },
      },
      { status: 201 }
    )
  );
}
