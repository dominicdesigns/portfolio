import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export const metadata = { title: "Domenico Loia - Portfolio" };

/* The live 404: header, a centred message with a way home, footer at the bottom of the screen. */
export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.bar}>
        <Header />
      </div>
      <div className={styles.message}>
        <h1 className={styles.title}>Whoops!</h1>
        <p className={styles.text}>It looks like that page doesn&apos;t exist. Please check the URL and try again.</p>
        <Link href="/" className={styles.button}>
          Back to Home
        </Link>
      </div>
      <div className={styles.bar}>
        <Footer />
      </div>
    </main>
  );
}
