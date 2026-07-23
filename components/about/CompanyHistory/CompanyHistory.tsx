import Link from "next/link";
import styles from "./CompanyHistory.module.css";
import Icon from "@/components/ui/Icon/Icon";

const CompanyHistory = () => {
  return (
    <section className={`sectionBase ${styles.historySection}`}>
      <div className={styles.historyDecor} aria-hidden="true"/>
      <div className="container">
        <div className={styles.historyWrap}>
          <div className={styles.historyContent}>
            <h2 className={`sectionTitle ${styles.historyTitle}`}>
              <span className="accent">Історія</span> компанії
            </h2>
            <div className={styles.historyTextWrap}>
              <p className="sectionDescription">
                ADA — рекламна агенція, яка сформувалась на основі багаторічного
                практичного досвіду у сфері реклами та виробництва.
              </p>
              <p className={`sectionDescription ${styles.historyTextExtra}`}>
                Наш підхід базується на практичному досвіді та розумінні
                реальних умов використання: ми не просто створюємо візуал, а
                продумуємо, як рішення працюватиме у середовищі бізнесу.
              </p>
              <p className="sectionDescription">
                Ми працюємо у чотирьох ключових напрямках та не обмежуємось
                окремими задачами, а реалізуємо проєкти системно — від ідеї до
                фінального результату.
              </p>
            </div>
            <Link className={`linkAccent ${styles.historyLink}`} href="/services">
              <span>Наші послуги</span>
              <Icon
                className={styles.historyLinkIcon}
                width={18}
                height={18}
                name="arrow-right"
              />
            </Link>
          </div>
          <div className={styles.historyImage}></div>
        </div>
      </div>
    </section>
  );
};

export default CompanyHistory;
