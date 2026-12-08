"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { statusDomainOf } from "@/data/projects";
import type { SiteStatus } from "@/hooks/use-status";
import { ProjectCover } from "./ProjectCard";
import styles from "./CaseStudy.module.scss";

type Props = {
  list: Project[];
  slug: string | null;
  statusOf: (slug: string) => SiteStatus | undefined;
  onChange: (slug: string | null) => void;
};

export default function CaseStudy({ list, slug, statusOf, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const index = slug ? list.findIndex((p) => p.slug === slug) : -1;
  const project = index >= 0 ? list[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index < 0) return;
      onChange(list[(index + dir + list.length) % list.length].slug);
    },
    [index, list, onChange],
  );

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, step]);

  const status = project ? statusOf(project.slug) : undefined;
  const domain = project ? statusDomainOf(project) : null;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="case-title"
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === ref.current) onChange(null);
      }}
    >
      {project && (
        <div className={styles.sheet}>
          <header className={styles.head}>
            <p className={styles.position}>
              {index + 1} of {list.length}
            </p>
            <div className={styles.headActions}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous project">
                Previous
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next project">
                Next
              </button>
              <button type="button" onClick={() => onChange(null)} className={styles.close}>
                Close
              </button>
            </div>
          </header>

          <div className={styles.grid}>
            <div className={styles.left}>
              <div className={styles.cover}>
                <ProjectCover project={project} sizes="(max-width: 860px) 92vw, 460px" />
              </div>

              <dl className={styles.facts}>
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{project.kind}</dd>
                </div>
                <div>
                  <dt>Runs on</dt>
                  <dd>{project.hosting}</dd>
                </div>
                {domain && (
                  <div>
                    <dt>Status</dt>
                    <dd className={styles.status}>
                      <span className={`dot ${status?.status ?? ""}`} aria-hidden="true" />
                      {status
                        ? status.status === "down"
                          ? "Not answering right now"
                          : `Live, ${status.ms} ms`
                        : "Checking…"}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className={styles.right}>
              <h2 id="case-title" className={styles.title}>
                {project.title}
              </h2>
              <p className={styles.summary}>{project.summary}</p>

              <h3 className={styles.h3}>The brief</h3>
              <p>{project.brief}</p>

              <h3 className={styles.h3}>What I built</h3>
              <ul className={styles.built}>
                {project.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <h3 className={styles.h3}>Stack</h3>
              <ul className={styles.stack}>
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              {project.quote && (
                <blockquote className={styles.quote}>
                  <p>{project.quote}</p>
                  <cite>{project.client}</cite>
                </blockquote>
              )}

              <div className={styles.actions}>
                {project.url && !project.private && (
                  <a className="btn" href={project.url} target="_blank" rel="noopener noreferrer">
                    Visit {domain}
                  </a>
                )}
                {project.private && (
                  <p className={styles.privateNote}>
                    {project.private}: the live site is password protected, so there&apos;s no public link.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
