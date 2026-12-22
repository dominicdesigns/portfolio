import styles from "./Footer.module.css";

const LINKS = [
  { label: "X", href: "https://x.com/domenico_loia" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/domenicoloia" },
  { label: "Resume", href: "/domenico-loia-resume.pdf" },
  { label: "Unsplash", href: "https://unsplash.com/@domenicoloia" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={`t-label ${styles.copy}`}>© 2026 Domenico Loia</p>
      <span className={styles.dot} aria-hidden="true" />
      <ul className={styles.social}>
        {LINKS.map((l) => (
          <li key={l.label}>
            <a className="t-label" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
