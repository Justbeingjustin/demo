"use client";

import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Project = {
  id: string;
  name: string;
  description: string | null;
  updated_at: string;
};

export function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);

  async function loadProjects(showLoading = true) {
    if (showLoading) {
      setLoading(true);
    }
    setLoadError(null);

    const response = await fetch("/api/projects", {
      method: "GET",
      cache: "no-store",
    });
    const payload = await response.json();

    if (!response.ok) {
      setLoadError(payload.error ?? "Unable to load projects.");
      setLoading(false);
      return;
    }

    setProjects(payload.projects ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void loadProjects();
  }, []);

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setCreateError(null);

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
      }),
    });
    const payload = await response.json();

    if (!response.ok) {
      setCreateError(payload.error ?? "Unable to create project.");
      setSaving(false);
      return;
    }

    setName("");
    setDescription("");
    setCreateError(null);
    setIsCreateOpen(false);
    setSaving(false);
    await loadProjects(false);
  }

  useEffect(() => {
    if (!isCreateOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) {
        setIsCreateOpen(false);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCreateOpen, saving]);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Projects</CardTitle>
              <CardDescription>
                A simple view of the current workspace projects.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setCreateError(null);
                  setIsCreateOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                New project
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4">
          {loadError ? (
            <div className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-700">
              {loadError}
            </div>
          ) : null}

          <div className="grid gap-4">
            {loading ? (
              <div className="rounded-[24px] border border-dashed border-black/10 bg-white/60 p-8 text-sm text-[var(--muted-foreground)]">
                Loading projects...
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-black/10 bg-white/60 p-10 text-center">
                <p className="text-lg font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                  No projects yet
                </p>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Open the modal to create the first project.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-[24px] border border-black/6 bg-white/75 p-5"
                  >
                    <div>
                      <div>
                        <p className="text-lg font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                          {project.name}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                          {project.description || "No description yet."}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                      Updated {new Date(project.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {isCreateOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(20,33,43,0.42)] px-4 py-6 backdrop-blur-sm md:items-center"
          onClick={() => {
            if (!saving) {
              setIsCreateOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-project-title"
            className="w-full max-w-xl rounded-[28px] border border-white/60 bg-white/96 shadow-[0_32px_80px_-36px_rgba(10,23,36,0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/8 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                  Project intake
                </p>
                <h2
                  id="create-project-title"
                  className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]"
                >
                  Create a project
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                  Add a new project record for the team to manage.
                </p>
              </div>
              <button
                type="button"
                className="rounded-xl p-2 text-[var(--muted-foreground)] transition hover:bg-black/[0.04] hover:text-[var(--foreground)]"
                onClick={() => {
                  if (!saving) {
                    setIsCreateOpen(false);
                  }
                }}
                aria-label="Close create project modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <form className="space-y-5" onSubmit={handleCreate}>
                <div className="space-y-2">
                  <Label htmlFor="project-name">Project name</Label>
                  <Input
                    id="project-name"
                    placeholder="Website refresh"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-description">Description</Label>
                  <Textarea
                    id="project-description"
                    placeholder="What is this project for?"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                  />
                </div>
                {createError ? (
                  <div className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-700">
                    {createError}
                  </div>
                ) : null}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    className="rounded-xl"
                    onClick={() => setIsCreateOpen(false)}
                    disabled={saving}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="rounded-xl" disabled={saving}>
                    {saving ? (
                      "Creating..."
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create project
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
