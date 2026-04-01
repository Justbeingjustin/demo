import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const configured = isSupabaseConfigured();

  if (configured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    const claims = data?.claims;

    if (claims?.sub) {
      redirect("/dashboard/projects");
    }
  }

  return (
    <main className="min-h-screen px-6">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center">
        <div className="space-y-6 text-center">
          <h1 className="text-5xl font-semibold tracking-[-0.08em] text-[var(--foreground)] md:text-7xl">
            Hello World
          </h1>
          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--foreground)] !text-white hover:bg-[color-mix(in_srgb,var(--foreground)_92%,white)]"
            >
              <Link href="/login" className="!text-white">
                Login
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
