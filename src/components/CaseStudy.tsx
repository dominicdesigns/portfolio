import Link from "next/link";
import type { ReactNode } from "react";
import type { CaseStudy as Case, ImpactIcon } from "@/content/cases";
import CaseMedia from "./CaseMedia";
import styles from "./CaseStudy.module.css";

/* exact shapes from the live site (Phosphor-style, 24px grid) */
const ICONS: Record<ImpactIcon, ReactNode> = {
  users: (
    <>
      <circle cx="12" cy="13.5" r="3.75" className={styles.fill} />
      <circle cx="6" cy="8.25" r="3" className={styles.fill} />
      <circle cx="18" cy="8.25" r="3" className={styles.fill} />
      <path d="M18 11.25c1.771-.001 3.439.833 4.5 2.25" />
      <path d="M1.5 13.5c1.061-1.417 2.729-2.251 4.5-2.25" />
      <circle cx="12" cy="13.5" r="3.75" />
      <path d="M6.75 20.25c1.095-1.859 3.092-3 5.25-3s4.155 1.141 5.25 3" />
      <path d="M15.094 7.5c.39-1.509 1.87-2.468 3.407-2.207 1.537.261 2.618 1.655 2.487 3.209-.13 1.553-1.429 2.748-2.988 2.748" />
      <path d="M6 11.25c-1.559 0-2.858-1.195-2.988-2.748-.131-1.554.95-2.948 2.487-3.209 1.536-.261 3.017.698 3.407 2.207" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="4.5" className={styles.fill} />
      <path d="M12 12l9-9" />
      <path d="M18.364 5.636c-3.305-3.297-8.584-3.515-12.15-.502-3.566 3.012-4.232 8.254-1.533 12.063 2.699 3.809 7.864 4.918 11.889 2.552 4.025-2.366 5.568-7.418 3.553-11.629" />
      <path d="M15.181 8.818c-1.536-1.534-3.948-1.753-5.735-.52-1.787 1.233-2.439 3.566-1.55 5.546.889 1.981 3.065 3.045 5.174 2.529 2.109-.515 3.549-2.462 3.424-4.63" />
    </>
  ),
};

export default function CaseStudy({ c }: { c: Case }) {
  return (
    <article className={styles.case}>
      <CaseMedia name={c.name} slug={c.slug} media={c.media} />
      <div className={styles.title}>
        <h2 className={`t-subheading ${styles.name}`}>{c.name}</h2>
        <p className={`t-body-large ${styles.headline}`}>{c.headline}</p>
      </div>
      <div className={styles.details}>
        <p className={`t-body ${styles.description}`}>{c.description}</p>
        {c.impact && (
          <div className={styles.impact}>
            <svg viewBox="0 0 24 24" width="16" height="16" className={styles.icon} aria-hidden="true">
              {ICONS[c.impact.icon]}
            </svg>
            <p className="t-body">{c.impact.text}</p>
          </div>
        )}
        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt className={`t-label ${styles.label}`}>Role</dt>
            <dd className="t-body">{c.role}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={`t-label ${styles.label}`}>Industry</dt>
            <dd className="t-body">{c.industry}</dd>
          </div>
        </dl>
        <Link href={`/${c.slug}`} className={styles.button}>
          <span className="t-small">View case study</span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
