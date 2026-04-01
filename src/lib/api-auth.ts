import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export const privateCacheHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function requireApiUser() {
  if (!isSupabaseConfigured()) {
    return {
      response: NextResponse.json(
        {
          error:
            "Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
        },
        { status: 500, headers: privateCacheHeaders }
      ),
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (error || !claims?.sub) {
    return {
      response: NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers: privateCacheHeaders }
      ),
    };
  }

  return {
    supabase,
    userId: String(claims.sub),
    email:
      typeof claims.email === "string" && claims.email.length > 0
        ? claims.email
        : "",
  };
}
