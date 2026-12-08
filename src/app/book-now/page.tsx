"use client";

import React, { useEffect, useRef, useState } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import walkingMail from "@/components/lottie/walking-mail.json";
import { socials } from "@/data/profile";
import styles from "./BookNow.module.scss";

const ENDPOINT = "https://wxa8o33hac.execute-api.eu-west-2.amazonaws.com/contact";

const TOPICS = ["A new website or app", "Changes to an existing site", "Shop or integration work", "DevOps or contract work"];
const PLATFORMS = ["Not sure yet", "Custom build (Next.js)", "Shopify", "WordPress", "Squarespace", "Wix"];
const FEATURES = [
  "Online shop",
  "Bookings",
  "Admin you can edit",
  "User accounts",
  "Payments",
  "SEO",
  "Analytics",
  "Integrations",
];
const BUDGETS = ["Under £1,500", "£1,500 – £3,000", "£3,000 – £5,000", "£5,000+", "Day rate (contract)"];

type State = "idle" | "sending" | "sent" | "error";

export default function BookNow() {
  const [state, setState] = useState<State>("idle");
  const [features, setFeatures] = useState<string[]>([]);
  const [walking, setWalking] = useState(false);
  const walkRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    walkRef.current?.setSpeed(4);
  }, [walking]);

  const toggle = (f: string) =>
    setFeatures((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const topic = String(form.get("topic") || "");
    const details = String(form.get("message") || "");

    // Same payload shape the contact Lambda already accepts.
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      websiteType: topic,
      preferredPlatform: String(form.get("platform") || ""),
      features,
      budget: String(form.get("budget") || ""),
      message: details,
    };

    setState("sending");
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionOk) {
      setWalking(true);
      setTimeout(() => setWalking(false), 2200);
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      formEl.reset();
      setFeatures([]);
    } catch {
      setState("error");
    }
  };

  return (
    <div className={styles.page}>
      {walking && (
        <div className={styles.walker} aria-hidden="true">
          <Lottie animationData={walkingMail} loop autoPlay lottieRef={walkRef} className={styles.walkerAnim} />
        </div>
      )}

      <header className={styles.head}>
        <h1 className={styles.title}>Start a project</h1>
        <p className={styles.lead}>
          Tell me what you&apos;re after and I&apos;ll reply within a working day, usually with a few questions and a
          time for a call. Prefer email? Write to{" "}
          <a href={`mailto:${socials.email}`}>{socials.email}</a>.
        </p>
      </header>

      {state === "sent" ? (
        <div className={styles.sent} role="status">
          <h2>Enquiry sent</h2>
          <p>Thanks. It&apos;s in my inbox and I&apos;ll reply within a working day.</p>
          <button type="button" className="btn ghost" onClick={() => setState("idle")}>
            Send another
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={onSubmit}>
          <fieldset className={styles.group}>
            <legend>About you</legend>
            <div className={styles.row3}>
              <label className={styles.field}>
                <span>Name</span>
                <input name="name" required autoComplete="name" />
              </label>
              <label className={styles.field}>
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label className={styles.field}>
                <span>
                  Phone <em>optional</em>
                </span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
            </div>
          </fieldset>

          <fieldset className={styles.group}>
            <legend>The project</legend>
            <div className={styles.row3}>
              <label className={styles.field}>
                <span>What do you need?</span>
                <select name="topic" required defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Platform</span>
                <select name="platform" defaultValue="Not sure yet">
                  {PLATFORMS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Budget</span>
                <select name="budget" defaultValue="">
                  <option value="">Prefer to discuss</option>
                  {BUDGETS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className={styles.features} role="group" aria-label="Features you might need">
              <span className={styles.featuresLabel}>Features you might need</span>
              <div className={styles.chips}>
                {FEATURES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={styles.chip}
                    aria-pressed={features.includes(f)}
                    onClick={() => toggle(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <label className={styles.field}>
              <span>Tell me about it</span>
              <textarea
                name="message"
                rows={6}
                required
                placeholder="What the business does, what the site should achieve, any deadlines or sites you like."
              />
            </label>
          </fieldset>

          {state === "error" && (
            <p className={styles.error} role="alert">
              The enquiry didn&apos;t send. Check your connection and try again, or email{" "}
              <a href={`mailto:${socials.email}`}>{socials.email}</a> directly.
            </p>
          )}

          <div className={styles.submitRow}>
            <button type="submit" className="btn" disabled={state === "sending"}>
              {state === "sending" ? "Sending enquiry…" : "Send enquiry"}
            </button>
            <p className={styles.privacy}>Your details are only used to reply to this enquiry.</p>
          </div>
        </form>
      )}
    </div>
  );
}
