import { CompanyStat } from "@/types/company";
import styles from "./Achievements.module.css";

type AchievementsProps = {
  items: CompanyStat[];
};

const Achievements = ({ items }: AchievementsProps) => {
  return (
    <section className="sectionBase">
      <div className="container">
        <h2 className={`sectionTitle ${styles.achievementsTitle}`}>
          Наші <span className="accent">досягнення</span>
        </h2>
        <p className={`sectionDescription ${styles.achievementsDescription}`}>
          Показники, які відображають наш досвід і розвиток
        </p>

        <ul className={styles.achievementsList}>
          {items.map(({ id, value, label }) => (
            <li className={styles.achievementsItem} key={id}>
              <p className={styles.achievementsValue}>{value}</p>
              <p className={styles.achievementsLabel}>{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
