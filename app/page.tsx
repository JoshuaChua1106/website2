import Image from "next/image";
import styles from "./page.module.css";
import me from "../public/me.png";


export default function Home() {
  return (
    <main className={styles.hero}>
      
      {/* Top Section */}
      <header className={styles.top}>
        <h1 className={styles.name}>
          Joshua Chua
        </h1>
      </header>

      {/* Content section */}
      <section className={styles.content}>
        <Image src={me} alt="picture of me" className={styles.photo} preload></Image>
      </section>

    </main>
    
  );
}
