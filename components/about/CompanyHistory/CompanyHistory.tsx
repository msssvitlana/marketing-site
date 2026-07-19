import Link from "next/link";
import styles from "./CompanyHistory.module.css";
import Icon from "@/components/ui/Icon/Icon";

const CompanyHistory = () => {
  return (
    <section className={styles.historySection}>
      <div className={styles.historyDecor}></div>
      <div className="container">
        <div className={styles.historyWrap}>
          <div className={styles.historyContent}>
            <h2 className={styles.historyTitle}>
              <span className="accent">Історія</span> компанії
            </h2>
            <div className={styles.historyTextWrap}>
              <p className={styles.historyText}>
                ADA — рекламна агенція, яка сформувалась на основі багаторічного
                практичного досвіду у сфері реклами та виробництва.
              </p>
              <p className={`${styles.historyText} ${styles.historyTextExtra}`}>
                Наш підхід базується на практичному досвіді та розумінні
                реальних умов використання: ми не просто створюємо візуал, а
                продумуємо, як рішення працюватиме у середовищі бізнесу.
              </p>
              <p className={styles.historyText}>
                Ми працюємо у чотирьох ключових напрямках та не обмежуємось
                окремими задачами, а реалізуємо проєкти системно — від ідеї до
                фінального результату.
              </p>
            </div>
            <Link className={styles.historyLink} href="/services">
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
