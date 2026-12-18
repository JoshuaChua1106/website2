import Image from "next/image";
import styles from "./page.module.css";
import me from "../public/me.png";
import Ascii from "./components/Ascii";



export default function Home() {
  return (
    <main className={styles.hero}>

      {/* Top Section */}
      <header className={styles.top}>
        <h1 className={styles.name}>
          Joshua Chua
        </h1>


        {/* Name adjusted left and right */}
        {/* <h1 className={styles.name}>
          Chua
        </h1> */}
      </header>



      {/* Content section */}
      <section className={styles.content}>
        <Ascii src="/raw/warframe.jpg" cols={200} stretch={1.25} className={styles.lotus} />
        <Image src={me} alt="picture of me" className={styles.photo} preload></Image>

      </section>

    </main>
    
  );
}
