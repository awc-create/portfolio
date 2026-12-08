import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CV_PATH, education, experience, learning, skills } from "@/data/profile";
import styles from "./About.module.scss";

export const metadata: Metadata = {
  title: "About",
  description: "Adnan Said: AWS engineer at IASME, ex-BT DevOps, founder of Adaptive Workflow Consultancy.",
};

export default function About() {
  return (
    <div className={styles.page}>
      <section className={styles.intro} aria-labelledby="about-title">
        <div>
          <h1 id="about-title" className={styles.title}>
            From engines to infrastructure
          </h1>
          <div className={styles.story}>
            <p>
              I trained as a mechanical engineer at Aston, then followed the part of the work I enjoyed most, building
              things and watching them run, into software. An MSc in Computer Science later, I spent four years in
              DevOps at BT and now work as an AWS engineer at IASME, the company behind Cyber Essentials.
            </p>
            <p>
              Alongside that I run Adaptive Workflow Consultancy. I design and build sites for businesses and
              charities, and host them on a platform I built myself, so the same person who wrote the code is the
              one who keeps it online.
            </p>
            <p>
              Engineering still shapes how I work: tolerances, drawings, documentation, and a habit of asking what
              happens when it fails.
            </p>
          </div>
          <div className={styles.actions}>
            <a className="btn" href={CV_PATH} download>
              Download CV (PDF)
            </a>
            <Link className="btn ghost" href="/book-now">
              Get in touch
            </Link>
          </div>
        </div>

        <figure className={styles.portrait}>
          <div className={styles.photo}>
            <Image
              src="/images/me.jpg"
              alt="Adnan sitting cross-legged in a bright room"
              fill
              sizes="(max-width: 860px) 80vw, 360px"
              priority
            />
          </div>
          <figcaption>Detail A. The engineer, at rest.</figcaption>
        </figure>
      </section>

      <section className={styles.section} aria-labelledby="exp-title">
        <h2 id="exp-title" className={styles.h2}>
          Experience
        </h2>
        <ol className={styles.timeline}>
          {experience.map((r) => (
            <li key={`${r.org}-${r.title}`} className={styles.role}>
              <div className={styles.when}>
                <span className="mono">{r.period}</span>
              </div>
              <div>
                <h3 className={styles.roleTitle}>
                  {r.title}
                  <span className={styles.org}>{r.org}</span>
                </h3>
                <ul className={styles.points}>
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.h2}>
          Tools I use
        </h2>
        <dl className={styles.skills}>
          {skills.map((s) => (
            <div key={s.group} className={styles.skillRow}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${styles.section} ${styles.split}`}>
        <div>
          <h2 className={styles.h2}>Education</h2>
          <ul className={styles.plain}>
            {education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>
                  {e.org}, {e.period}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={styles.h2}>Working towards</h2>
          <ul className={styles.plain}>
            {learning.map((l) => (
              <li key={l}>
                <strong>{l}</strong>
              </li>
            ))}
          </ul>
          <p className={styles.aside}>
            Outside work: travel, hiking, books, and fundraising for Midland Heart, Lymphoma UK and Prostate Cancer UK.
          </p>
        </div>
      </section>
    </div>
  );
}
