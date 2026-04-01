import { redirect } from "next/navigation";

import { Sidebar } from "@/components/dashboard/sidebar";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims?.sub) {
    redirect("/login");
  }

  const email = typeof claims.email === "string" ? claims.email : "Signed in";

  return (
    <main className="mesh-shell min-h-screen lg:flex">
      <Sidebar email={email} />

      <section className="min-w-0 flex-1 px-4 py-6 md:px-8 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-[var(--foreground)]">
              Protected workspace
            </h1>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}
