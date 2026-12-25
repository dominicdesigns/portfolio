import Script from "next/script";
import Header from "@/components/Header";
import Hero from "@/components/hero/Hero";
import "@/styles/hero-pill.css";
import Footer from "@/components/Footer";
import CaseStudy from "@/components/CaseStudy";
import { CASES } from "@/content/cases";
import Reveal from "@/components/Reveal";
import styles from "./page.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/");

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroColumn}>
          {/* the 3D room fills the column; the header sits on top of it */}
          <Hero />
          <Header />
        </div>
      </section>
      <main id="main" className={styles.container}>
        <Reveal as="section" className={styles.cases} aria-label="Case studies">
          {CASES.map((c) => (
            <CaseStudy key={c.slug} c={c} />
          ))}
        </Reveal>
        <Footer />
      </main>
      <Script src="/scripts/hero-pill.js" strategy="afterInteractive" />
    </>
  );
}
