import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.copy}>
          <p className={styles.eyebrow}>cat-distribution.systems</p>
          <h1 className={styles.title}>Coming soon...</h1>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            Status: operative in position
          </p>
        </header>
        <figure className={styles.frame}>
          <Image
            className={styles.cat}
            src="/commando-cat.avif"
            alt="A tabby cat peeking out from inside a dark fabric storage cube"
            width={2084}
            height={4624}
            sizes="(min-width: 56rem) 40vh, min(90vw, 34vh)"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </main>
    </div>
  );
}
