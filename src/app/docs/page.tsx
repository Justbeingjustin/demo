import { SwaggerViewer } from "@/components/swagger/swagger-viewer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function DocsPage() {
  return (
    <main className="mesh-shell min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="bg-white/60">
          <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Badge>Workspace API</Badge>
                <span className="text-sm uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  OpenAPI
                </span>
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.06em] text-[var(--foreground)]">
                Workspace endpoints
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted-foreground)]">
                The document is served from `/api/openapi` and includes the auth,
                projects, and settings routes used by the application.
              </p>
            </div>
          </CardContent>
        </Card>

        <SwaggerViewer />
      </div>
    </main>
  );
}
