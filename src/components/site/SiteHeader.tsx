"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./SiteHeader.module.scss";

const LINKS = [
  { href: "/", label: "root/" },
  { href: "/projects", label: "projects" },
  { href: "/about", label: "about" },
  { href: "/book-now", label: "book a call" },
];

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark-mode"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark-mode", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  };

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.mark} aria-label="Adnan Said, home">
        <span className={styles.name}>Adnan Said</span>
        <span className={styles.practice}>Adaptive Workflow Consultancy</span>
      </Link>

      <nav aria-label="Primary" className={styles.nav}>
        <ul>
          {LINKS.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link href={href} aria-current={active ? "page" : undefined} className={styles.link}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        className={styles.theme}
        onClick={toggleTheme}
        aria-pressed={dark}
        title={dark ? "Switch to drafting film (light)" : "Switch to blueprint (dark)"}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <rect x="2.5" y="2.5" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2.5 17.5 17.5 2.5V17.5Z" fill="currentColor" />
        </svg>
        <span>{dark ? "Blueprint" : "Film"}</span>
      </button>
    </header>
  );
}
