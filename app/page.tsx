import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.hero}>
      <header className={styles.top}>
        <h1 className={styles.name}>
          Joshua Chua
        </h1>
      </header>

    </main>
    
  );
}
