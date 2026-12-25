import Link from "next/link";
import type { WorkCard, WorkMedia } from "@/content/work";
import LoopVideo from "@/components/LoopVideo";
import LetterCascadeTag from "./LetterCascadeTag";
import styles from "./ProjectCard.module.css";
import { optimized, largest, posterUrl } from "@/lib/img";

const CARD = "(max-width: 767.98px) calc(100vw - 48px), 488px";

/* Port of the Framer component "Card/Project". On desktop, hovering the card
   turns the media grey and brings up an arrow button; hovering the button
   shows a "View case study" tooltip under it. */
export default function ProjectCard({ c, media, priority }: { c: WorkCard; media?: WorkMedia; priority?: boolean }) {
  const m = media ?? c.media;
  /* 1080px covers the 488px card on 2x screens (and full-width phones), so the still frame stays sharp */
  const poster = m.kind === "video" ? posterUrl(m.poster, 1080) : undefined;
  return (
    <Link href={`/${c.slug}`} className={styles.card}>
      <div className={styles.media}>
        {m.kind === "video" ? (
          <>
            {/* the first card's still frame is what people see first: fetch it before anything else */}
            {priority && poster && <link rel="preload" as="image" href={poster} fetchPriority="high" />}
            <LoopVideo src={m.src} poster={poster} eager={priority} margin="300px 0px" />
          </>
        ) : (
          // through the image optimizer, except the animated GIF which passes through as is
          <picture>
            {m.mobile && <source media="(max-width: 767.98px)" {...srcOnly(optimized(largest(m.mobile.src, m.mobile.srcSet), "calc(100vw - 48px)"))} />}
            <img {...optimized(largest(m.src, m.srcSet), CARD)} alt="" loading="lazy" decoding="async" draggable={false} />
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

/* a <source> takes srcSet and sizes only */
function srcOnly(o: { src: string; srcSet?: string; sizes: string }) {
  return { srcSet: o.srcSet ?? o.src, sizes: o.sizes };
}
