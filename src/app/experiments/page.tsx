import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExperimentsPlayground from "@/components/experiments/ExperimentsPlayground";
import styles from "./page.module.css";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/experiments", "Domenico Loia - Portfolio");

export default function ExperimentsPage() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <Header />
        </div>
      </div>
      <main className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>Side projects and experiments.</h1>
          <ExperimentsPlayground />
        </div>
        <Footer />
      </main>
    </>
  );
}
