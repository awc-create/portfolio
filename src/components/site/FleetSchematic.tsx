"use client";

import { projects, statusDomainOf } from "@/data/projects";
import { useStatus } from "@/hooks/use-status";
import styles from "./FleetSchematic.module.scss";

const STAGES = [
  { name: "git push", detail: "main-hetz branch" },
  { name: "GitHub Actions", detail: "build, test, image to GHCR" },
  { name: "edge-app-1", detail: "Hetzner box: Docker, Traefik, TLS" },
];

// Sites that actually ship through the shared pipeline
const fleet = projects.filter((p) => p.hosting.includes("pipeline") || p.slug === "awc-platform");

export default function FleetSchematic() {
  const { bySlug, data } = useStatus();
  const upCount = data?.sites.filter((s) => s.status !== "down" && fleet.some((f) => f.slug === s.slug)).length;

  const checked = data
    ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" }).format(
        new Date(data.checkedAt),
      )
    : null;

  return (
    <figure className={styles.figure} aria-labelledby="fleet-caption">
      <div className={styles.drawing}>
        <ol className={styles.pipeline}>
          {STAGES.map((s, i) => (
            <li key={s.name} className={styles.stage} style={{ animationDelay: `${0.15 + i * 0.35}s` }}>
              <span className={styles.stageNo}>{i + 1}</span>
              <span className={styles.stageName}>{s.name}</span>
              <span className={`${styles.stageDetail} mono`}>{s.detail}</span>
            </li>
          ))}
        </ol>

        <ul className={styles.sites} aria-label="Sites served">
          {fleet.map((p, i) => {
            const s = bySlug.get(p.slug);
            const domain = statusDomainOf(p);
            return (
              <li key={p.slug} className={styles.site} style={{ animationDelay: `${1.2 + i * 0.06}s` }}>
                <span className={`dot ${s?.status ?? ""}`} aria-hidden="true" />
                <span className={`${styles.domain} mono`}>{domain}</span>
                <span className={`${styles.ms} mono`}>
                  {s ? (s.ms != null ? `${s.ms} ms` : "no reply") : ""}
                  <span className="sr-only">{s ? `, ${s.status}` : ""}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <figcaption id="fleet-caption" className={styles.caption}>
        Fig. 1. Every custom site I host ships through this pipeline.{" "}
        {data
          ? `${upCount} of ${fleet.length} answering at ${checked} UK.`
          : "Checking live status…"}
      </figcaption>
    </figure>
  );
}
