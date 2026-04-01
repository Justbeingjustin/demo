import { NextRequest, NextResponse } from "next/server";

import { createRouteClient } from "@/lib/supabase/route";

const defaultSuccessPath = "/dashboard/projects";
const defaultFailurePath = "/login";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const redirectPath =
    next && next.startsWith("/") && !next.startsWith("//") ? next : defaultSuccessPath;

  if (!code) {
    return NextResponse.redirect(new URL(defaultFailurePath, request.url));
  }

  const { supabase, applyCookies } = createRouteClient(request);
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return applyCookies(NextResponse.redirect(new URL(defaultFailurePath, request.url)));
  }

  return applyCookies(NextResponse.redirect(new URL(redirectPath, request.url)));
}
