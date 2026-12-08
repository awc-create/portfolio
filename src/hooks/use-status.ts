"use client";

import { useEffect, useState } from "react";

export type SiteStatus = {
  slug: string;
  domain: string;
  status: "up" | "slow" | "down";
  ms: number | null;
};

type StatusPayload = { checkedAt: string; sites: SiteStatus[] };

// One request per page load, shared by every component that asks.
let pending: Promise<StatusPayload | null> | null = null;

function load(): Promise<StatusPayload | null> {
  pending ??= fetch("/api/status")
    .then((r) => (r.ok ? (r.json() as Promise<StatusPayload>) : null))
    .catch(() => null);
  return pending;
}

export function useStatus() {
  const [data, setData] = useState<StatusPayload | null>(null);

  useEffect(() => {
    let alive = true;
    load().then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, []);

  const bySlug = new Map((data?.sites ?? []).map((s) => [s.slug, s]));
  return { data, bySlug, loaded: data !== null };
}
