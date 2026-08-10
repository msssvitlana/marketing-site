import { companyPhone } from "@/constants/company";
import PhoneLink from "../PhoneLink/PhoneLink";
import styles from "./CTA.module.css";

type CTAPops = {
  accent: string;
  title: string;
  description: string;
};

const CTA = ({ accent, title, description }: CTAPops) => {
  return (
    <section className={styles.sectionCTA}>
      <div className="container">
        <div className={styles.ctaWrap}>
          <h2 className={`sectionTitle ${styles.ctaTitle}`}>
            {title} <span className="accent">{accent}</span>
          </h2>
          <p className={`sectionDescription ${styles.ctaDescription}`}>
            {description}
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
