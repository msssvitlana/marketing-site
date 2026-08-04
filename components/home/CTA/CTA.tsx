import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./CTA.module.css";
import { companyPhone } from "@/constants/company";

const CTA = () => {
  return (
    <section className="sectionLast">
      <div className="container">
        <div className={styles.ctaWrap}>
          <h2 className={`sectionTitle ${styles.ctaTitle}`}>
            <span className="accent">Маєте ідею? </span> Реалізуємо її разом
          </h2>
          <p className={`sectionDescription ${styles.ctaDescription}`}>
            Зв&apos;яжіться з нами та отримайте безкоштовну консультацію від наших
            експертів.
          </p>
          <PhoneLink
            className={`buttonPrimary ${styles.ctaPhone}`}
            phone={companyPhone}
          >
            Зателефонувати
          </PhoneLink>
        </div>
      </div>
    </section>
  );
};

export default CTA;
