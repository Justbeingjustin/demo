import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { isSupabaseConfigured } from "@/lib/env";
import { createRouteClient } from "@/lib/supabase/route";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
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
    return NextResponse.json({ error: "Invalid email or password." }, { status: 400 });
  }

  const { supabase, applyCookies } = createRouteClient(request);
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error || !data.user) {
    return NextResponse.json(
      { error: error?.message ?? "Unable to sign in." },
      { status: 401 }
    );
  }

  return applyCookies(
    NextResponse.json({
      session: Boolean(data.session),
      requiresEmailConfirmation: false,
      user: {
        id: data.user.id,
        email: data.user.email ?? parsed.data.email,
      },
    })
  );
}
