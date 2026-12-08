"use client";

import Link from "next/link";
import { useState } from "react";
import FleetSchematic from "@/components/site/FleetSchematic";
import ProjectCard from "@/components/work/ProjectCard";
import CaseStudy from "@/components/work/CaseStudy";
import { projects } from "@/data/projects";
import { useStatus } from "@/hooks/use-status";
import styles from "./Home.module.scss";

const featured = projects.filter((p) => p.featured);

export default function Home() {
  const { bySlug } = useStatus();
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.intro}>
          <h1 id="hero-title" className={styles.title}>
            I build websites and apps, then I run them.
          </h1>
          <p className={styles.lead}>
            I&apos;m Adnan, a mechanical engineer turned DevOps engineer. By day I build cloud platforms at IASME.
            Through Adaptive Workflow Consultancy I design, build and host sites for businesses, charities and
            people with something to say.
          </p>
          <div className={styles.actions}>
            <Link href="/projects" className="btn">
              See the work
            </Link>
            <Link href="/book-now" className="btn ghost">
              Book a call
            </Link>
          </div>
          <p className={styles.availability}>
            <span className="dot up" aria-hidden="true" /> Available for select projects
          </p>
        </div>

        <div className={styles.schematic}>
          <FleetSchematic />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="work-title">
        <div className={styles.sectionHead}>
          <h2 id="work-title" className={styles.h2}>
            Selected work
          </h2>
          <Link href="/projects" className={styles.more}>
            All {projects.length} projects
          </Link>
        </div>
        <div className={styles.featured}>
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} status={bySlug.get(p.slug)} onOpen={setOpen} />
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="ways-title">
        <h2 id="ways-title" className={styles.h2}>
          Two ways to work with me
        </h2>
        <div className={styles.ways}>
          <div className={styles.way}>
            <h3>For your business</h3>
            <p>
              A website or web app you can run yourself, built properly and kept online. One person from first sketch
              to launch, and still there after it.
            </p>
            <ul>
              <li>Custom Next.js sites with an admin you can edit</li>
              <li>Shops on Shopify or built from scratch, with Stripe</li>
              <li>WordPress, Squarespace and Wix care and fixes</li>
              <li>Connecting your shop to stock, accounts and spreadsheets</li>
            </ul>
            <Link href="/book-now" className="btn">
              Start a project
            </Link>
          </div>
          <div className={styles.way}>
            <h3>For your engineering team</h3>
            <p>
              Five years of DevOps at BT and IASME: AWS, infrastructure as code and the pipelines that ship it, with
              security and documentation treated as part of the job.
            </p>
            <ul>
              <li>Terraform and Pulumi on AWS</li>
              <li>GitHub Actions and GitLab CI, OIDC deploy roles</li>
              <li>IAM governance, DNS and network reviews</li>
              <li>Containers, Traefik and self-hosted platforms</li>
            </ul>
            <Link href="/about" className="btn ghost">
              Experience and CV
            </Link>
          </div>
        </div>
      </section>

      <CaseStudy list={featured} slug={open} statusOf={(s) => bySlug.get(s)} onChange={setOpen} />
    </>
  );
}
