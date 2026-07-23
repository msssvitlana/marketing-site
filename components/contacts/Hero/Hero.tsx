import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./Hero.module.css";
import { COMPANY_PHONE } from "@/constants/company";

const Hero = () => {
  return (
    <section className={`sectionBase ${styles.sectionContacts}`}>
      <div className={styles.heroBackground} aria-hidden="true" />
      <div className="container">
        <p className={`heroEyebrow ${styles.heroEyebrow}`}>Контакти</p>
        <h1 className={`heroTitle ${styles.heroTitle}`}>
          Ми на <span className="accent">зв&apos;язку</span>
        </h1>
        <p className={`heroDescription ${styles.heroDescription}`}>
          Готові обговорити ваш проєкт та знайти найкраще рішення для вашого
          бізнесу.
        </p>

        <PhoneLink
          className={`buttonPrimary ${styles.heroPhone}`}
          phone={COMPANY_PHONE}
        >
          Зателефонувати
        </PhoneLink>
      </div>
    </section>
  );
};

export default Hero;
