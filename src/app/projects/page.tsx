"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/work/ProjectCard";
import CaseStudy from "@/components/work/CaseStudy";
import { kinds, projects, type ProjectKind } from "@/data/projects";
import { useStatus } from "@/hooks/use-status";
import styles from "./Projects.module.scss";

type Filter = "All" | ProjectKind;

export default function Projects() {
  const { bySlug, data } = useStatus();
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<string | null>(null);

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.kind === filter)),
    [filter],
  );

  const live = data?.sites.filter((s) => s.status !== "down").length;

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1 className={styles.title}>Work</h1>
        <p className={styles.lead}>
          Sites, shops and systems for {projects.length - 2} clients, plus the platform they run on and a product of
          my own. Open any project for the brief, what I built and the stack.
          {live != null && (
            <>
              {" "}
              <span className={styles.liveNote}>
                <span className="dot up" aria-hidden="true" /> {live} live right now.
              </span>
            </>
          )}
        </p>
      </header>

      <div className={styles.filters} role="group" aria-label="Filter projects by type">
        {(["All", ...kinds] as Filter[]).map((k) => {
          const count = k === "All" ? projects.length : projects.filter((p) => p.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={filter === k}
              className={styles.filter}
              onClick={() => setFilter(k)}
            >
              {k}
              <span className={styles.count}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.grid}>
        {list.map((p) => (
          <ProjectCard key={p.slug} project={p} status={bySlug.get(p.slug)} onOpen={setOpen} />
        ))}
      </div>

      <CaseStudy list={list} slug={open} statusOf={(s) => bySlug.get(s)} onChange={setOpen} />
    </div>
  );
}
