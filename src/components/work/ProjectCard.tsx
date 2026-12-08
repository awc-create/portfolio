"use client";

import Image from "next/image";
import type { Project } from "@/data/projects";
import { statusDomainOf } from "@/data/projects";
import type { SiteStatus } from "@/hooks/use-status";
import styles from "./ProjectCard.module.scss";

type Props = {
  project: Project;
  status?: SiteStatus;
  onOpen: (slug: string) => void;
  size?: "large" | "normal";
};

export function ProjectCover({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} homepage`}
        fill
        sizes={sizes}
        className={styles.img}
      />
    );
  }
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <span className={styles.phTitle}>{project.title}</span>
      <span className={styles.phNote}>
        {project.private ? project.industry : project.kind === "Own product" ? "In development" : "Behind the scenes"}
      </span>
    </div>
  );
}

export default function ProjectCard({ project, status, onOpen, size = "normal" }: Props) {
  const domain = statusDomainOf(project);

  return (
    <article className={`${styles.card} ${size === "large" ? styles.large : ""}`}>
      <button
        type="button"
        className={styles.hit}
        onClick={() => onOpen(project.slug)}
        aria-haspopup="dialog"
        aria-label={`Read about ${project.title}`}
      />
      <div className={styles.cover}>
        <ProjectCover
          project={project}
          sizes={size === "large" ? "(max-width: 760px) 92vw, 560px" : "(max-width: 760px) 92vw, 380px"}
        />
        {project.private && <span className={styles.flag}>{project.private}</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <p className={styles.meta}>
          <span>{project.kind}</span>
          <span>{project.industry}</span>
          <span>{project.year}</span>
        </p>
        {domain && (
          <p className={`${styles.domain} mono`}>
            <span className={`dot ${status?.status ?? ""}`} aria-hidden="true" />
            {domain}
            {status && <span className="sr-only">, currently {status.status}</span>}
          </p>
        )}
      </div>
    </article>
  );
}
