import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/work/ProjectCard";
import { WORK } from "@/content/work";
import styles from "./page.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/work", "Domenico Loia - Portfolio");

export default function WorkPage() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <Header />
        </div>
      </div>
      <main className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>Selected work.</h1>
          <div className={styles.grid}>
            {WORK.map((c, i) => (
              <ProjectCard key={c.slug} c={c} priority={i === 0} />
            ))}
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}
