import styles from "./SectionTag.module.css";

/* the section icons from the live About page (24px grid, soft fill + 1.5 stroke) */
const S = 'stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="currentColor" fill="none"';
const F = 'fill="currentColor" fill-opacity="0.3"';

const ICONS = {
  workflow:
    `<path d="M 11.25 0 L 0 0 L 0 11.25 L 5.25 16.5 L 16.5 16.5 L 16.5 5.25 Z" ${F} transform="translate(3.75 3.75)"/>` +
    `<path d="M 0 11.25 L 0 0 L 11.25 0 L 11.25 11.25 Z" ${S} transform="translate(9 9)"/>` +
    `<path d="M 0 11.25 L 0 0 L 11.25 0 L 11.25 11.25 Z" ${S} transform="translate(3.75 3.75)"/>` +
    `<path d="M 0 0 L 5.25 5.25" ${S} transform="translate(15 3.75)"/>` +
    `<path d="M 0 0 L 5.25 5.25" ${S} transform="translate(3.75 3.75)"/>` +
    `<path d="M 0 0 L 5.25 5.25" ${S} transform="translate(3.75 15)"/>` +
    `<path d="M 0 0 L 5.25 5.25" ${S} transform="translate(15 15)"/>`,
  experience:
    `<path d="M 0 3.75 L 18 3.75 L 18 0.75 C 18 0.336 17.664 0 17.25 0 L 0.75 0 C 0.336 0 0 0.336 0 0.75 Z" ${F} transform="translate(3 6)"/>` +
    `<path d="M 0 0 L 18 0 L 18 3 C 18 3.414 17.664 3.75 17.25 3.75 L 0.75 3.75 C 0.336 3.75 0 3.414 0 3 Z" ${F} transform="translate(3 15.75)"/>` +
    `<path d="M 0.75 13.5 C 0.336 13.5 0 13.164 0 12.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 12.75 C 18 13.164 17.664 13.5 17.25 13.5 Z" ${S} transform="translate(3 6)"/>` +
    `<path d="M 7.5 3 L 7.5 1.5 C 7.5 0.672 6.828 0 6 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 3" ${S} transform="translate(8.25 3)"/>` +
    `<path d="M 0 0 L 18 0" ${S} transform="translate(3 15.75)"/>` +
    `<path d="M 0 0 L 18 0" ${S} transform="translate(3 9.75)"/>`,
  tools: (() => {
    const sq = "M 0.75 4.5 C 0.336 4.5 0 4.164 0 3.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 3.75 0 C 4.164 0 4.5 0.336 4.5 0.75 L 4.5 3.75 C 4.5 4.164 4.164 4.5 3.75 4.5 Z";
    const at = ["15.75 3.75", "3.75 3.75", "15.75 15.75", "3.75 15.75"];
    return (
      at.map((t) => `<path d="${sq}" ${F} transform="translate(${t})"/>`).join("") +
      at.map((t) => `<path d="${sq}" ${S} transform="translate(${t})"/>`).join("") +
      `<path d="M 0 7.5 L 0 0" ${S} transform="translate(6 8.25)"/>` +
      `<path d="M 7.5 0 L 0 0" ${S} transform="translate(8.25 18)"/>` +
      `<path d="M 0 0 L 0 7.5" ${S} transform="translate(18 8.25)"/>` +
      `<path d="M 0 0 L 7.5 0" ${S} transform="translate(8.25 6)"/>`
    );
  })(),
  personal: (() => {
    const pal = "M 9 15 C 9 13.758 10.007 12.75 11.25 12.75 L 15.582 12.75 C 16.632 12.751 17.542 12.025 17.776 11.002 C 17.931 10.32 18.006 9.622 18 8.923 C 17.958 3.971 13.86 -0.049 8.906 0 C 3.972 0.052 0 4.066 0 9 C 0 12.92 2.506 15.885 6 17.12 C 6.688 17.364 7.452 17.258 8.048 16.836 C 8.645 16.415 8.999 15.731 9 15 Z";
    const dot = "M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z";
    return (
      `<path d="${pal}" ${F} transform="translate(3 3)"/>` +
      `<path d="${pal}" ${S} transform="translate(3 3)"/>` +
      ["10.875 6", "6.75 8.25", "6.75 13.5", "15 8.25"].map((t) => `<path d="${dot}" fill="currentColor" transform="translate(${t})"/>`).join("")
    );
  })(),
};

export type TagIcon = keyof typeof ICONS;

export default function SectionTag({ icon, children }: { icon: TagIcon; children: string }) {
  return (
    <div className={styles.tag}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[icon] }} />
      <h3 className={styles.name}>{children}</h3>
    </div>
  );
}
