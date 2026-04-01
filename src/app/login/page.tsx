import { redirect } from "next/navigation";

import { AuthPanel } from "@/components/auth/auth-panel";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage() {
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
    <main className="mesh-shell min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-xl items-center justify-center">
        <AuthPanel configured={configured} />
      </div>
    </main>
  );
}
