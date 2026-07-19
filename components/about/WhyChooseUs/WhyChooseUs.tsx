import { CompanyAdvantage } from "@/types/company";
import styles from "./WhyChooseUs.module.css";

import Link from "next/link";
import Icon from "@/components/ui/Icon/Icon";

type WhyChooseUsProps = {
  items: CompanyAdvantage[];
};

const WhyChooseUs = ({ items }: WhyChooseUsProps) => {
  return (
    <section className={styles.advantagesSection}>
      <div className={styles.advantagesDecor}></div>

      <div className="container">
        <div className={styles.advantagesWrap}>
          <div className={styles.advantagesContent}>
            <h2 className={styles.advantagesTitle}>
              Чому <span className="accent">обирають нас</span>
            </h2>
            <ul className={styles.advantagesList}>
              {items.map(({ id, description }) => (
                <li className={styles.advantagesItem} key={id}>
                  <Icon
                    className={styles.advantagesItemIcon}
                    width={24}
                    height={24}
                    name="check"
                  />
                  <p className={styles.advantagesDescription}>{description}</p>
                </li>
              ))}
            </ul>
            <Link className={styles.advantagesLink} href="/portfolio">
              <span>Портфоліо</span>
              <Icon
                className={styles.advantagesLinkIcon}
                width={18}
                height={18}
                name="arrow-right"
              />
            </Link>
          </div>
          <div className={styles.advantagesImageWrap}></div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
