"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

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

type Profile = {
  email: string;
  full_name: string | null;
  company: string | null;
  website: string | null;
};

export function SettingsPanel() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadSettings() {
      setError(null);

      const response = await fetch("/api/settings", {
        method: "GET",
        cache: "no-store",
      });
      const payload = await response.json();

      if (!response.ok) {
        setError(payload.error ?? "Unable to load settings.");
        setLoading(false);
        return;
      }

      setProfile(payload.profile);
      setLoading(false);
    }

    void loadSettings();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);

    const response = await fetch("/api/settings", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(profile),
    });
    const payload = await response.json();

    if (!response.ok) {
      setSaving(false);
      setError(payload.error ?? "Unable to save settings.");
      return;
    }

    setProfile(payload.profile);
    setSaving(false);
    setMessage("Settings saved.");
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-[var(--muted-foreground)]">
          Loading settings...
        </CardContent>
      </Card>
    );
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-rose-700">
          {error ?? "No profile found."}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label>Account email</Label>
            <p className="text-sm font-medium leading-6 text-[var(--foreground)]">
              {profile.email}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full name</Label>
              <Input
                id="full_name"
                value={profile.full_name ?? ""}
                onChange={(event) =>
                  setProfile((current) =>
                    current
                      ? {
                          ...current,
                          full_name: event.target.value,
                        }
                      : current
                  )
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={profile.company ?? ""}
                onChange={(event) =>
                  setProfile((current) =>
                    current
                      ? {
                          ...current,
                          company: event.target.value,
                        }
                      : current
                  )
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              placeholder="https://example.com"
              value={profile.website ?? ""}
              onChange={(event) =>
                setProfile((current) =>
                  current
                    ? {
                        ...current,
                        website: event.target.value,
                      }
                    : current
                )
              }
            />
          </div>
          {error ? (
            <p className="rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          ) : null}
          {message ? (
            <p className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">
              {message}
            </p>
          ) : null}
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save settings"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
