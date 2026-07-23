import PhoneLink from "@/components/ui/PhoneLink/PhoneLink";
import styles from "./CTA.module.css";
import { COMPANY_PHONE } from "@/constants/company";

const CTA = () => {
  return (
    <section className="sectionLast">
      <div className="container">
        <div className={styles.ctaWrap}>
          <h2 className={`sectionTitle ${styles.ctaTitle}`}>
            Втілимо вашу ідею <span className="accent">разом</span>
          </h2>
          <p className={`sectionDescription ${styles.ctaDescription}`}>
            Зв&apos;яжіться з нами, щоб обговорити ваш проєкт.
          </p>
          <PhoneLink
            className={`buttonPrimary ${styles.ctaPhone}`}
            phone={COMPANY_PHONE}
          >
            Зателефонувати
          </PhoneLink>
        </div>
      </div>
    </section>
  );
};

export default CTA;
