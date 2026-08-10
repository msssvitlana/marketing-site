import styles from "./Developer.module.css";

const Developers = () => {
  return (
    <section className={styles.page}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Розробка</p>

        <h1 className={styles.title}>Вибачте!</h1>

        <p className={styles.description}>Наразі сайт ще в розробці.</p>

        <p className={styles.note}>
          Ми вже працюємо над ним і скоро повернемося.
        </p>
      </div>
    </section>
  );
};

export default Developers;
