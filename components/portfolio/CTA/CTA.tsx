import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./CTA.module.css";
import { companyPhone } from "@/constants/company";

const CTA = () => {
  return (
    <section className="sectionBase">
      <div className="container">
        <div className={styles.ctaWrap}>
          <h2 className={`sectionTitle ${styles.ctaTitle}`}>
            Плануєте подібний <span className="accent">проєкт?</span>
          </h2>
          <p className={`sectionDescription ${styles.ctaDescription}`}>
            Зв&apos;яжіться з нами — підберемо оптимальне рішення та реалізуємо
            його під ваші задачі.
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
