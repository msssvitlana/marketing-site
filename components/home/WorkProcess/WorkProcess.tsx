import { CompanyWorkProcessStep } from "@/types/company";
import styles from "./WorkProcess.module.css";

type WorkProcessProps = {
  companyWorkProcess: CompanyWorkProcessStep[];
};

const WorkProcess = ({ companyWorkProcess }: WorkProcessProps) => {
  return (
    <section className="sectionBase">
      <div className="container">
        <h2 className={`sectionTitle ${styles.workProcessTitle}`}>
          Як ми
          <span className="accent"> працюємо</span>
        </h2>
        <p className={`sectionDescription ${styles.workProcessDescription}`}>
          Простий і прозорий процес від ідеї до реалізації.
        </p>

        <ul className={styles.workProcessList}>
          {companyWorkProcess.map(({ id, step, title, description }) => (
            <li className={styles.workProcessItem} key={id}>
              <span className={styles.workProcessStep}>{step}</span>
              <div className={styles.workProcessText}>
                <h3 className={styles.workProcessItemTitle}>{title}</h3>
                <p className={styles.workProcessItemDescription}>
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WorkProcess;
