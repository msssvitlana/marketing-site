import styles from "./AboutCompany.module.css";
import Link from "next/link";
import Icon from "@/components/ui/Icon/Icon";
import { CompanyFeature } from "@/types/company";

type AboutCompanyProps = {
  companyFeatures: CompanyFeature[];
};

const AboutCompany = ({ companyFeatures }: AboutCompanyProps) => {
  return (
    <section className={`sectionBase ${styles.aboutCompanySection}`}>
      <div className={styles.aboutCompanyDecor} />
      <div className="container">
        <div className={styles.aboutCompanyWrap}>
          <div className={styles.aboutCompanyContent}>
            <h2 className={`sectionTitle ${styles.aboutCompanyTitle}`}>
              Про <span className="accent">компанію</span>{" "}
            </h2>
            <div className={styles.aboutCompanyDescriptionWrap}>
              <p className="sectionDescription">
                Ми — рекламна компанія, яка допомагає бізнесам ефективно
                презентувати себе через продумані та якісно реалізовані рішення.
              </p>
              <p className="sectionDescription">
                Працюємо з проєктами будь-якої складності — від поліграфії до
                масштабних конструкцій, підбираючи оптимальний підхід для
                кожного клієнта.
              </p>
            </div>
            <Link
              className={`linkAccent ${styles.aboutCompanyLink}`}
              href="/about"
            >
              <span>Детальніше</span>
              <Icon
                className={styles.aboutCompanyLinkIcon}
                width={18}
                height={18}
                name="arrow-right"
              />
            </Link>
          </div>

          <ul className={styles.aboutCompanyList}>
            {companyFeatures.map(({ id, label, icon }) => (
              <li className={styles.aboutCompanyItem} key={id}>
                <Icon
                  className={styles.aboutCompanyItemIcon}
                  width={102}
                  height={82}
                  name={icon}
                />
                <p className={styles.aboutCompanyItemLabel}>{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
