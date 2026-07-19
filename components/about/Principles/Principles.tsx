import { CompanyPrinciple } from "@/types/company";
import styles from "./Principles.module.css";
import Icon from "@/components/ui/Icon/Icon";

type PrinciplesProps = {
  items: CompanyPrinciple[];
};

const Principles = ({ items }: PrinciplesProps) => {
  return (
    <section className={styles.principlesSection}>
      <div className="container">
        <h2 className={styles.principlesTitle}>
          Наші <span className="accent">принципи</span>
        </h2>
        <p
          className={`${styles.baseTypography} ${styles.principlesDescription}`}
        >
          Стандарти якості та відповідальності, які ми впроваджуємо у кожному
          проєкті.
        </p>
        <ul className={styles.principlesList}>
          {items.map(({ id, title, description, icon }) => (
            <li className={styles.principlesItem} key={id}>
              <Icon
                className={styles.principlesItemIcon}
                width={102}
                height={102}
                name={icon}
              />
              <div className={styles.principlesItemInner}>
                <h3 className={styles.principlesItemSubtitle}>{title}</h3>
                <p
                  className={`${styles.baseTypography} ${styles.principlesItemDescription}`}
                >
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

export default Principles;
