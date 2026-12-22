import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionTag from "@/components/about/SectionTag";
import Reveal from "@/components/about/Reveal";
import LocationFlag from "@/components/about/LocationFlag";
import PhotoFan from "@/components/about/PhotoFan";
import TowerStamp from "@/components/about/TowerStamp";
import WorkflowKit from "@/components/about/WorkflowKit";
import PersonalPhotos from "@/components/about/PersonalPhotos";
import styles from "./page.module.css";
import { pageMeta } from "@/lib/seo";

const img = (name: string, w: number, h: number) => `/images/about/${name}.jpg?width=${w}&height=${h}`;

/* the three photos in the intro card, as set on the live page */
const FAN = {
  left: img("WAQjcR3Ai7sSwtGGMRmCcIUwFM", 6000, 4000),
  middle: img("jOjSo35I6zWBfANhbwX03QEys", 1365, 2048),
  right: img("w7jiil7jALtPkqWJ26JjX08WoU", 3000, 4000),
};

const PERSONAL = [
  { image: img("4L3UUo8cPwhEMBBmnOTGCLinF4", 2681, 4021), caption: "Running in NYC" },
  { image: img("46gB9gQQPE1Sh9zG1sU7tBig4Xo", 3024, 4032), caption: "Wanderess" },
  { image: img("g1fwdAChQbkLjkbb3ZuSxSFM8ww", 3024, 4032), caption: "5-LAKES" },
  { image: img("Plkj2H3NcWMgnsVvCNciWKBCQM", 2925, 4032), caption: "Florence" },
];

const EXPERIENCE = [
  {
    period: "2025 — 2026",
    role: "Product Designer",
    company: "Contovista",
    logo: "logo-contovista.png",
    text: "Owned end-to-end design of AI-powered banking features within the Personal and Business Finance Manager, reaching 5M+ retail clients across Swiss banks.",
  },
  {
    period: "2021 — 2025",
    role: "Senior UX Designer",
    company: "Evooq",
    logo: "logo-evooq.png",
    text: "Led end-to-end UX across a multi-platform product suite Multi Issuer Platform and Life Cycle Management Tool: designing shared configuration, working on cross functional journeys and flows used by global clients.",
  },
  {
    period: "2018 — 2020",
    role: "UX/UI Designer",
    company: "Lisk",
    logo: "logo-lisk.png",
    text: "Joined as the first UI/UX Designer and lead the 0→1 design of the Lisk Mobile Wallet.",
  },
  {
    period: "2016 — 2018",
    role: "Product Designer",
    company: "Plex",
    logo: "logo-plex.png",
    text: "Led the integration of Watchup (News) into the Plex ecosystem across multiple platforms.",
  },
];

const TOOLS = [
  { name: "Figma", use: "Design Tool", logo: "tool-figma.svg" },
  { name: "Claude", use: "Interactive Prototypes", logo: "tool-claude.png" },
  { name: "Miro", use: "Design Sprint & Collaboration", logo: "tool-miro.jpg" },
  { name: "Google Analytics", use: "Funnel Analysis", logo: "tool-google-analytics.webp" },
  { name: "Notion", use: "Documentation", logo: "tool-notion.jpg" },
  { name: "Jira", use: "Ticket Management", logo: "tool-jira.png" },
  { name: "Paper", use: "Design Tool", logo: "tool-paper.svg" },
  { name: "Storybook", use: "UI Framework", logo: "tool-storybook.svg" },
];

export const metadata = pageMeta("/about");

export default function About() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <Header />
        </div>
      </div>

      <main className={styles.container}>
        {/* intro */}
        <section className={styles.intro}>
          <h1 className={styles.title}>Behind the pixels.</h1>
          <div className={styles.hello}>
            <h2 className={styles.subtitle}>Ciao, I&apos;m Domenico</h2>
            <p className={`t-body-large ${styles.text}`}>
              Originally from the south of Italy, now based in{" "}
              <strong className={styles.place}>
                Zürich, Switzerland
                <LocationFlag country="Switzerland" />
              </strong>{" "}
              I have been working across Fintech, B2B2C and AI products where with research I turned complex systems into clear, trusted experiences.
            </p>
          </div>

          {/* the live page swaps the photo card's settings at 768px */}
          <div className={`${styles.fan} ${styles.fanDesktop}`}>
            <PhotoFan variant="desktop" layout="row" photoWidth={220} middleFront={false} {...FAN} />
          </div>
          <div className={`${styles.fan} ${styles.fanMobile}`}>
            <PhotoFan variant="mobile" layout="fan" photoWidth={220} middleFront {...FAN} />
          </div>

          <div className={styles.story}>
            <p className={`t-body-large ${styles.text} ${styles.focus}`}>
              I began my journey as a self-taught designer during my high school years, fueled by a passion for visual aesthetics. Starting with online tutorials, I created Photoshop templates and sold them on Themeforest.
              <br />
              <br />
              I changed locations. All these hands-on experiences helped me develop and sharpen my skills, both soft and hard, designing for different industries and always striving for simplicity and attention to detail. I got the privilege to work with amazing people, learning from their experience and approach.
            </p>
            <TowerStamp hoverLabel="Where it all began." stampWidth={84} tilt={0} />
          </div>
        </section>

        {/* my workflow */}
        <Reveal className={styles.workflow}>
          <SectionTag icon="workflow">My workflow</SectionTag>
          <div className={styles.workflowRow}>
            <div className={styles.copy}>
              <h3 className={styles.heading}>Crafting end-to-end experiences for complex, data-heavy products.</h3>
              <div className={styles.copyBody}>
                <p className={`t-body-large ${styles.text}`}>
                  I like owning a product area end to end, working in a small team, with numbers I can move. I want to be close to users, engineers and to see what I design reach production quickly.
                </p>
                <Link href="/experiments" className={styles.button}>
                  <span className="t-small">View experiments</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className={styles.kit}>
              <WorkflowKit section={false} link="/experiments" />
            </div>
          </div>
        </Reveal>

        {/* experience */}
        <Reveal className={styles.experience}>
          <SectionTag icon="experience">Experience</SectionTag>
          <ul className={styles.jobs}>
            {EXPERIENCE.map((j) => (
              <li key={j.company} className={styles.job}>
                <p className={`t-body ${styles.period}`}>{j.period}</p>
                <div className={styles.jobBody}>
                  <h4 className={`t-subheading ${styles.role}`}>
                    <span>{j.role}</span>
                    <span>at</span>
                    <span className={styles.company}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/images/about/${j.logo}`} alt="" width={20} height={20} />
                      <span>{j.company}</span>
                    </span>
                  </h4>
                  <p className={`t-body ${styles.text}`}>{j.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={styles.lower}>
          {/* tools */}
          <Reveal className={styles.tools}>
            <SectionTag icon="tools">Tools I use</SectionTag>
            <ul className={styles.toolGrid}>
              {TOOLS.map((t) => (
                <li key={t.name} className={styles.tool}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/about/${t.logo}`} alt="" width={56} height={56} loading="lazy" />
                  <div>
                    <h4 className="t-subheading">{t.name}</h4>
                    <p className={`t-body ${styles.text}`}>{t.use}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* personal */}
          <section className={styles.personal}>
            <div className={styles.personalHead}>
              <SectionTag icon="personal">Personal</SectionTag>
              <p className={`t-body-large ${styles.text}`}>
                When I&apos;m not designing, you can find me cycling, running, getting lost with my compact camera, baking and making ice creams.
              </p>
            </div>
            <PersonalPhotos layout="strip" zoomViewer={false} expand hoverStyle="tilt" stack={false} numbers bottom={36} items={PERSONAL} />
          </section>
        </div>

        <Footer />
      </main>
    </>
  );
}
