import { NextResponse } from "next/server";

import { openApiDocument } from "@/lib/openapi";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(openApiDocument, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
