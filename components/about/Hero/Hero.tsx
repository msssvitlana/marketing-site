import Link from "next/link";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className="container">
        <p className={styles.heroEyebrow}>Про компанію</p>
        <h1 className={styles.heroTitle}>
          <span className="accent">Експерти</span> у сфері реклами та
          візуальних рішень
        </h1>
        <p className={styles.heroDescription}>
          Команда, яка допомагає бізнесу ефективно презентувати себе через
          продумані та якісно реалізовані рішення.
        </p>
        <Link href="/contacts" className={styles.heroLink}>
          Зателефонувати
        </Link>
      </div>
    </section>
  );
};

export default Hero;
