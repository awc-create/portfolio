"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { socials } from "@/data/profile";
import styles from "./TitleBlock.module.scss";

const SHEETS: Record<string, { n: number; title: string }> = {
  "/": { n: 1, title: "General arrangement" },
  "/projects": { n: 2, title: "Work" },
  "/about": { n: 3, title: "Experience" },
  "/book-now": { n: 4, title: "Enquiries" },
};

function fmt(tz?: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    ...(tz ? { timeZone: tz } : {}),
  }).format(new Date());
}

export default function TitleBlock() {
  const pathname = usePathname() || "/";
  const key = Object.keys(SHEETS).find((k) => (k === "/" ? pathname === "/" : pathname.startsWith(k))) ?? "/";
  const sheet = SHEETS[key];

  const [uk, setUk] = useState("");
  const [local, setLocal] = useState("");

  useEffect(() => {
    const tick = () => {
      setUk(fmt("Europe/London"));
      setLocal(fmt());
    };
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className={styles.block}>
      <div className={`${styles.cell} ${styles.motto}`}>
        <span className={styles.label}>Practice</span>
        <span className={styles.value}>Adaptive Workflow Consultancy</span>
        <span className={styles.note}>Streamlining success, one workflow at a time.</span>
      </div>

      <div className={styles.cell}>
        <span className={styles.label}>Drawn by</span>
        <span className={styles.value}>Adnan Said</span>
        <span className={styles.note}>Birmingham, UK</span>
      </div>

      <div className={styles.cell}>
        <span className={styles.label}>Time</span>
        <span className={`${styles.value} mono`} suppressHydrationWarning>
          {uk ? `${uk} UK` : "–"}
        </span>
        <span className={styles.note} suppressHydrationWarning>
          {uk && local && uk !== local ? `${local} where you are` : "Replies within a working day"}
        </span>
      </div>

      <div className={styles.cell}>
        <span className={styles.label}>Sheet</span>
        <span className={styles.value}>
          {sheet.n} of 4, {sheet.title.toLowerCase()}
        </span>
        <span className={`${styles.note} mono`}>rev. 2026-12</span>
      </div>

      <div className={`${styles.cell} ${styles.links}`}>
        <span className={styles.label}>Elsewhere</span>
        <a href={`mailto:${socials.email}`} className={styles.email}>
          {socials.email}
        </a>
        <span className={styles.icons}>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={17} />
          </a>
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub size={17} />
          </a>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram size={17} />
          </a>
          <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
            <FaTiktok size={15} />
          </a>
        </span>
      </div>
    </footer>
  );
}
