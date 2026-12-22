import Link from "next/link";
import type { WorkCard, WorkMedia } from "@/content/work";
import LetterCascadeTag from "./LetterCascadeTag";
import styles from "./ProjectCard.module.css";

/* Port of the Framer component "Card/Project". On desktop, hovering the card
   turns the media grey and brings up an arrow button; hovering the button
   shows a "View case study" tooltip under it. */
export default function ProjectCard({ c, media }: { c: WorkCard; media?: WorkMedia }) {
  const m = media ?? c.media;
  return (
    <Link href={`/${c.slug}`} className={styles.card}>
      <div className={styles.media}>
        {m.kind === "video" ? (
          <video src={m.src} poster={m.poster} autoPlay loop muted playsInline preload="auto" aria-hidden="true" />
        ) : (
          // pre-sized files with their own srcSet (and an animated GIF), so next/image adds nothing here
          <picture>
            {m.mobile && <source media="(max-width: 767.98px)" srcSet={m.mobile.srcSet ?? m.mobile.src} sizes="100vw" />}
            <img src={m.src} srcSet={m.srcSet} sizes="(max-width: 767.98px) 100vw, 488px" alt="" draggable={false} />
          </picture>
        )}
        <span className={styles.button} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M5 12h14M14 17l5-5-5-5" />
          </svg>
          <span className={styles.tip}>
            <span className={styles.tipInner}>View case study</span>
          </span>
        </span>
      </div>
      <div className={styles.content}>
        <h2 className={styles.name}>{c.name}</h2>
        <div className={styles.details}>
          <p className={styles.subtitle}>{c.subtitle}</p>
          <div className={styles.tags}>
            {c.tags.map((t) => (
              <LetterCascadeTag key={t} text={t} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
