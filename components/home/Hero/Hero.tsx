import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./Hero.module.css";
import { companyPhone } from "@/constants/company";

const Hero = () => {
  return (
    <section className={`sectionBase ${styles.heroSection}`}>
      <div className="container">
        <p className={`heroEyebrow ${styles.heroEyebrow}`}>
          Рекламне агентство
        </p>
        <h1 className={`heroTitle ${styles.heroTitle}`}>
          <span className="accent">Рекламні рішення</span> будь-якої складності
        </h1>
        <p className={`heroDescription ${styles.heroDescription}`}>
          Від дизайну до реалізації масштабних рекламних конструкцій.
        </p>
        <PhoneLink
          className={`buttonPrimary ${styles.heroPhone}`}
          phone={companyPhone}
        >
          Зателефонувати
        </PhoneLink>
      </div>
    </section>
  );
};

export default Hero;
