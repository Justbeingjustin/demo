import { NextResponse } from "next/server";
import { z } from "zod";

import { privateCacheHeaders, requireApiUser } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

const updateSettingsSchema = z.object({
  full_name: z.string().max(120).optional().nullable(),
  company: z.string().max(120).optional().nullable(),
  website: z
    .union([z.string().url().max(200), z.literal(""), z.null()])
    .optional(),
});

export async function GET() {
  const auth = await requireApiUser();

  if ("response" in auth) {
    return auth.response;
  }

  const { supabase, userId, email } = auth;
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        id: userId,
        email,
      },
      {
        onConflict: "id",
      }
    )
    .select("id, email, full_name, company, website, created_at, updated_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: privateCacheHeaders }
    );
  }

  return NextResponse.json(
    { profile: data },
    { headers: privateCacheHeaders }
  );
}

export async function PATCH(request: Request) {
  const auth = await requireApiUser();

  if ("response" in auth) {
    return auth.response;
  }

  const payload = await request.json();
  const parsed = updateSettingsSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid settings payload." },
      { status: 400, headers: privateCacheHeaders }
    );
  }

  const { supabase, userId } = auth;
  const normalized = {
    full_name: parsed.data.full_name?.trim() || null,
    company: parsed.data.company?.trim() || null,
    website:
      typeof parsed.data.website === "string" && parsed.data.website.trim().length > 0
        ? parsed.data.website.trim()
        : null,
  };

  const { data, error } = await supabase
    .from("profiles")
    .update(normalized)
    .eq("id", userId)
    .select("id, email, full_name, company, website, created_at, updated_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: privateCacheHeaders }
    );
  }

  return NextResponse.json(
    { profile: data },
    { headers: privateCacheHeaders }
  );
}
