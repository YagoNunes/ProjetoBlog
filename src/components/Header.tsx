import styles from "./Header.module.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Canhogram</div>
      <nav className={styles.navIcons}>
        <Link href="/" className={styles.icon}>🏠</Link>
        <Link href="/buscar" className={styles.icon}>🔍</Link>
        <Link href="/perfil" className={styles.icon}>👤</Link>
      </nav>
    </header>
  );
}
