import { type CSSProperties, type ReactNode } from "react";
import Rich from "./Rich";
import ExpandMedia from "./ExpandMedia";
import InlineVideo from "./InlineVideo";
import BackButton from "./BackButton";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/work/ProjectCard";
import { WORK, NEXT_MEDIA } from "@/content/work";
import { CASE_ICONS, type CaseIcon } from "./icons";
import s from "./Case.module.css";
import { optimized, largest, posterUrl } from "@/lib/img";

/* Building blocks of the case study pages. Each one mirrors a frame of the live Framer pages;
   type styles, spacing and colours are measured from domenicoloia.com. */

export function Icon({ name, className }: { name: CaseIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: CASE_ICONS[name] }}
    />
  );
}

/* ---------- text ---------- */

export const SectionTitle = ({ children }: { children: string }) => (
  <h2 className={s.h3}>
    <Rich>{children}</Rich>
  </h2>
);
export const Statement = ({ children }: { children: string }) => (
  <p className={s.statement}>
    <Rich>{children}</Rich>
  </p>
);
export const Subhead = ({ children }: { children: string }) => (
  <h3 className={s.h4}>
    <Rich>{children}</Rich>
  </h3>
);
/** 24/32 line inside running text (a pull line, or the "\nTitle" headings with a blank line above) */
export const Callout = ({ children }: { children: string }) => (
  <p className={s.h3}>
    <Rich>{children}</Rich>
  </p>
);
export const Lead = ({ children }: { children: string }) => (
  <p className={s.lead}>
    <Rich>{children}</Rich>
  </p>
);
export const Body = ({ children }: { children: string }) => (
  <p className={s.body}>
    <Rich>{children}</Rich>
  </p>
);
export const Label = ({ children }: { children: string }) => <p className={s.label}>{children}</p>;
export const Divider = () => <hr className={s.divider} />;

/* ---------- layout ---------- */

/** rise: fades in on scroll, on the blocks that do so on the live site */
export function Stack({ gap, children, className, rise }: { gap: number; children: ReactNode; className?: string; rise?: boolean }) {
  const Box = rise ? Reveal : "div";
  return (
    <Box className={`${s.stack} ${className ?? ""}`} style={{ gap }}>
      {children}
    </Box>
  );
}

/* ---------- hero ---------- */

/** `wide` (1440px up) / `tablet` / `phone`: the wording the live page uses at those sizes, where it differs */
type Meta = { label: string; value: string; wide?: string; tablet?: string; phone?: string };

function MetaValue({ m }: { m: Meta }) {
  const wide = m.wide ?? m.value;
  const tab = m.tablet ?? m.value;
  const ph = m.phone ?? tab;
  if (wide === m.value && tab === m.value && ph === m.value) return <Rich>{m.value}</Rich>;
  return (
    <>
      <span className={s.vWide}>
        <Rich>{wide}</Rich>
      </span>
      <span className={s.vDesk}>
        <Rich>{m.value}</Rich>
      </span>
      <span className={s.vTab}>
        <Rich>{tab}</Rich>
      </span>
      <span className={s.vPhone}>
        <Rich>{ph}</Rich>
      </span>
    </>
  );
}

export function Hero({
  client,
  year,
  title,
  media,
  intro,
  meta,
  compact,
  topPad,
  mediaFade = true,
}: {
  client: string;
  year: string;
  title: string;
  media: { src: string; srcSet?: string; caption: string; ratio?: number; video?: boolean; poster?: string; plain?: boolean; radius?: number };
  intro: string;
  meta: Meta[];
  /** older pages put the overview 24px under the intro instead of 42px */
  compact?: boolean;
  /** the live title blocks have 0, 1 or 2px of vertical padding: [desktop, tablet and phone] */
  topPad?: [number, number];
  mediaFade?: boolean;
}) {
  const heroMedia = media.plain ? (
    <Picture src={media.src} srcSet={media.srcSet} ratio={media.ratio ?? 4 / 3} alt={media.caption} radius={media.radius} eager />
  ) : media.video ? (
    <InlineVideo src={media.src} poster={media.poster} ratio={media.ratio} radius={8} label={media.caption} eager />
  ) : (
    <div className={s.heroMedia}>
      <ExpandMedia kind="image" src={media.src} srcSet={media.srcSet} sizes="(max-width: 1104px) 100vw, 1024px" caption={media.caption} ratio={media.ratio} background="transparent" priority />
    </div>
  );
  return (
    <header className={s.hero}>
      {media.video && media.poster && <link rel="preload" as="image" href={posterUrl(media.poster, 1024)} fetchPriority="high" />}
      <BackButton />
      <div className={s.heroMain}>
        <div className={`${s.heroTop}`} style={topPad ? ({ "--tp": `${topPad[0]}px`, "--tp-m": `${topPad[1]}px` } as CSSProperties) : undefined}>
          <p className={s.crumbs} data-part="crumbs">
            <span>{client}</span>
            <span className={s.dot} aria-hidden="true" />
            <span>{year}</span>
          </p>
          <h1 className={s.title} data-part="title">{title}</h1>
        </div>
        {/* on the live site the media has its own fade inside the block's, except on Contovista */}
        <div className={mediaFade ? s.heroMediaIn : undefined} data-part="media">{heroMedia}</div>
      </div>
      <div className={`${s.heroInfo} ${compact ? s.heroInfoCompact : ""}`} data-part="info">
        <p className={s.body}>
          <Rich>{intro}</Rich>
        </p>
        <dl className={s.meta}>
          {meta.map((m) => (
            <div key={m.label} className={s.metaItem}>
              <dt className={s.body}>{m.label}</dt>
              <dd className={`${s.body} ${s.ink}`}>
                <MetaValue m={m} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

/* ---------- blocks ---------- */

export function QuickSummary({ items }: { items: { label: string; text: string; wide?: string; tablet?: string; phone?: string }[] }) {
  return (
    <section className={s.summary}>
      <SectionTitle>**Quick summary**</SectionTitle>
      <div className={s.summaryGrid}>
        {items.map((it) => (
          <div key={it.label} className={s.summaryCell}>
            <p className={s.body}>{it.label}</p>
            <p className={`${s.body} ${s.ink}`}>
              <MetaValue m={{ label: it.label, value: it.text, wide: it.wide, tablet: it.tablet, phone: it.phone }} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function IconTile({ name }: { name: CaseIcon }) {
  return (
    <span className={s.iconTile}>
      <Icon name={name} />
    </span>
  );
}

export function SignalList({ title, items }: { title: string; items: { icon: CaseIcon; title: string; text: string }[] }) {
  return (
    <section className={s.signals}>
      <SectionTitle>{title}</SectionTitle>
      <ul className={s.signalList}>
        {items.map((it) => (
          <li key={it.title} className={s.signal}>
            <IconTile name={it.icon} />
            <div className={s.signalText}>
              <h3 className={s.h4}>{it.title}</h3>
              <p className={s.body}>{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export type Feature = { video?: string; image?: string; caption: string; label: string; title: string; text: string };

export function FeaturePair({ items }: { items: Feature[] }) {
  return (
    <div className={s.features}>
      {items.map((f) => (
        <div key={f.title} className={s.feature}>
          <ExpandMedia kind={f.video ? "video" : "image"} src={(f.video ?? f.image)!} caption={f.caption} sizes="(max-width: 767.98px) 100vw, 480px" />
          <div className={s.featureText}>
            <Label>{f.label}</Label>
            <div className={s.featureCopy}>
              <h3 className={s.h4}>{f.title}</h3>
              <p className={s.body}>
                <Rich>{f.text}</Rich>
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Quote({ kicker, children }: { kicker: string; children: string }) {
  return (
    <aside className={s.quote}>
      <p className={s.quoteKicker}>{kicker}</p>
      <p className={s.h3}>
        <Rich>{children}</Rich>
      </p>
    </aside>
  );
}

export function CardGrid({ items }: { items: { icon: CaseIcon; title: string; text: string }[] }) {
  return (
    <ul className={s.cardGrid}>
      {items.map((it) => (
        <li key={it.title} className={s.card}>
          <IconTile name={it.icon} />
          <div className={s.cardText}>
            <p className={`${s.body} ${s.ink}`}>
              <strong>{it.title}</strong>
            </p>
            <p className={s.body}>{it.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Process({ steps, wide }: { steps: { title: string; text: string }[]; wide?: boolean }) {
  return (
    <ol className={`${s.process} ${wide ? s.processWide : ""}`}>
      {steps.map((st, i) => (
        <li key={st.title} className={`${s.step} ${i % 2 ? s.stepRight : ""}`}>
          <div className={s.stepCard}>
            <span className={s.stepNo}>{i + 1}</span>
            <div className={s.stepText}>
              <h3 className={s.h3}>{st.title}</h3>
              <p className={s.body}>{st.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Figure({
  src,
  srcSet,
  caption,
  ratio = 4 / 3,
  framed,
}: {
  src: string;
  srcSet?: string;
  caption: string;
  ratio?: number;
  /** the 1px inset frame some live images have */
  framed?: boolean;
}) {
  const media = <ExpandMedia kind="image" src={src} srcSet={srcSet} caption={caption} ratio={ratio} sizes="(max-width: 1104px) 100vw, 1024px" background="transparent" />;
  return framed ? <div className={s.heroMedia}>{media}</div> : media;
}

/** plain image without the viewer (radius 8 on the live pages) */
export function Picture({
  src,
  srcSet,
  alt = "",
  ratio,
  eager,
  radius,
}: {
  src: string;
  srcSet?: string;
  alt?: string;
  ratio: number;
  eager?: boolean;
  radius?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...optimized(largest(src, srcSet), "(max-width: 1104px) 100vw, 1024px")}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={s.picture}
      style={{ aspectRatio: String(ratio), ...(radius !== undefined ? { borderRadius: radius } : {}) }}
    />
  );
}

export function Video({ src, label, ratio = 4 / 3 }: { src: string; label: string; ratio?: number }) {
  return <InlineVideo src={src} label={label} ratio={ratio} radius={12} />;
}

/** a titled media section: heading and lead text, then the media */
export function MediaSection({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className={s.mediaSection}>
      <div className={s.mediaHead}>
        <SectionTitle>{title}</SectionTitle>
        <Lead>{text}</Lead>
      </div>
      {children}
    </section>
  );
}

export function ImpactGrid({ items }: { items: { value: string; label: string; text: string }[] }) {
  return (
    <ul className={s.impactGrid}>
      {items.map((it) => (
        <li key={it.label} className={s.impact}>
          <p className={s.impactValue}>
            <strong>{it.value}</strong>
          </p>
          <p className={`${s.body} ${s.ink}`}>
            <strong>{it.label}</strong>
          </p>
          <p className={s.body}>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={s.list}>
      {items.map((t) => (
        <li key={t}>
          <p className={s.lead}>
            <Rich>{t}</Rich>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className={s.list}>
      {items.map((t) => (
        <li key={t}>
          <p className={s.lead}>
            <Rich>{t}</Rich>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function SeeNext({ slugs }: { slugs: string[] }) {
  const cards = slugs.map((sl) => WORK.find((w) => w.slug === sl)!).filter(Boolean);
  return (
    <section className={s.next}>
      <h2 className={s.nextTitle}>
        <Icon name="squares" />
        <span>See next</span>
      </h2>
      <div className={s.nextGrid}>
        {cards.map((c) => (
          <ProjectCard key={c.slug} c={c} media={NEXT_MEDIA[c.slug]} />
        ))}
      </div>
    </section>
  );
}

