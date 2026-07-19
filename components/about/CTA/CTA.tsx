import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./CTA.module.css";
import { COMPANY_PHONE } from "@/constants/company";

const CTA = () => {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaWrap}>
          <h2 className={styles.ctaTitle}>
            Втілимо вашу ідею <span className="accent">разом</span>
          </h2>
          <p className={styles.ctaDescription}>
            Зв&apos;яжіться з нами, щоб обговорити ваш проєкт.
          </p>
          <PhoneLink phone={COMPANY_PHONE} className={styles.ctaPhone}>
            Зателефонувати
          </PhoneLink>
        </div>
      </div>
    </section>
  );
};

export default CTA;
