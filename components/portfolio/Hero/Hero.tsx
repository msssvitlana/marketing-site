import styles from "./Hero.module.css";
const Hero = () => {
  return (
    <section className={`sectionBase ${styles.sectionHero}`}>
      <div className="container">
        <p className={`heroEyebrow ${styles.heroEyebrow}`}>Портфоліо</p>
        <h1 className={`heroTitle ${styles.heroTitle}`}>
          <span className="accent">Наш досвід</span> у проєктах
        </h1>
        <p className={`heroDescription ${styles.heroDescription}`}>Приклади реалізованих рішень для бізнесу різного масштабу.</p>
      </div>
    </section>
  );
};

export default Hero;
