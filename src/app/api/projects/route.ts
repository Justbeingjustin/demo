import { NextResponse } from "next/server";
import { z } from "zod";

import { privateCacheHeaders, requireApiUser } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

const createProjectSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(600).optional().or(z.literal("")),
});

export async function GET() {
  const auth = await requireApiUser();

  if ("response" in auth) {
    return auth.response;
  }

  const { supabase } = auth;
  const { data, error } = await supabase
    .from("projects")
    .select("id, owner_id, name, description, created_at, updated_at")
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: privateCacheHeaders }
    );
  }

  return NextResponse.json(
    { projects: data ?? [] },
    { headers: privateCacheHeaders }
  );
}

export async function POST(request: Request) {
  const auth = await requireApiUser();

  if ("response" in auth) {
    return auth.response;
  }

  const payload = await request.json();
  const parsed = createProjectSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid project payload." },
      { status: 400, headers: privateCacheHeaders }
    );
  }

  const { supabase, userId } = auth;
  const { data, error } = await supabase
    .from("projects")
    .insert({
      owner_id: userId,
      name: parsed.data.name,
      description: parsed.data.description || null,
    })
    .select("id, owner_id, name, description, created_at, updated_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: privateCacheHeaders }
    );
  }

  return NextResponse.json(
    { project: data },
    { status: 201, headers: privateCacheHeaders }
  );
}
