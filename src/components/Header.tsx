import Link from "next/link";
import Image from "next/image";
import ThemeSwitch from "./ThemeSwitch";
import LetsConnect from "./lets-connect/LetsConnect";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        <Link href="/" className={styles.logo} aria-label="Domenico Loia, home">
          <Image src="/images/domenico.jpg" alt="Memoji icon in the navigation" width={48} height={48} priority />
        </Link>
      </div>
      <div className={styles.right}>
        <ThemeSwitch />
        <LetsConnect />
      </div>
    </nav>
  );
}
