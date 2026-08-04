import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./Hero.module.css";
import { companyPhone } from "@/constants/company";

const Hero = () => {
  return (
    <section className={`sectionBase ${styles.heroSection}`}>
      <div className="container">
        <p className={`heroEyebrow ${styles.heroEyebrow}`}>Про компанію</p>
        <h1 className={`heroTitle ${styles.heroTitle}`}>
          <span className="accent">Експерти</span> у сфері реклами та візуальних
          рішень
        </h1>
        <p className={`heroDescription ${styles.heroDescription}`}>
          Команда, яка допомагає бізнесу ефективно презентувати себе через
          продумані та якісно реалізовані рішення.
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
