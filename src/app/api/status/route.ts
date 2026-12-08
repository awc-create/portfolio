// Public, cached uptime for the sites shown on the portfolio.
// Returns only up/slow/down and response time per domain. No auth, no internals.

import { NextResponse } from "next/server";
import { projects, statusDomainOf } from "@/data/projects";

export const dynamic = "force-dynamic";

type SiteStatus = {
  slug: string;
  domain: string;
  status: "up" | "slow" | "down";
  ms: number | null;
};

const TTL_MS = 5 * 60 * 1000;
let cache: { at: number; data: SiteStatus[] } | null = null;
let inflight: Promise<SiteStatus[]> | null = null;

async function check(slug: string, domain: string): Promise<SiteStatus> {
  const start = Date.now();
  try {
    const res = await fetch(`https://${domain}`, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: { "user-agent": "adaptiveworks-status/1.0" },
    });
    // Drain nothing: we only need headers to know the site answered.
    res.body?.cancel().catch(() => {});
    const ms = Date.now() - start;
    if (res.status >= 500) return { slug, domain, status: "down", ms };
    return { slug, domain, status: ms > 3000 ? "slow" : "up", ms };
  } catch {
    return { slug, domain, status: "down", ms: null };
  }
}

async function checkAll(): Promise<SiteStatus[]> {
  const targets = projects
    .map((p) => ({ slug: p.slug, domain: statusDomainOf(p) }))
    .filter((t): t is { slug: string; domain: string } => Boolean(t.domain));
  return Promise.all(targets.map((t) => check(t.slug, t.domain)));
}

export async function GET() {
  const now = Date.now();
  if (!cache || now - cache.at > TTL_MS) {
    inflight ??= checkAll().finally(() => {
      inflight = null;
    });
    const data = await inflight;
    cache = { at: Date.now(), data };
  }

  return NextResponse.json(
    { checkedAt: new Date(cache.at).toISOString(), sites: cache.data },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=300" } },
  );
}
