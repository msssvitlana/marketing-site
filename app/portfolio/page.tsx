import CTA from "@/components/portfolio/CTA/CTA";
import Hero from "@/components/portfolio/Hero/Hero";
import PortfolioSection from "@/components/portfolio/PortfolioSection/PortfolioSection";
import { printingGallery } from "@/constants/gallery";

import styles from "./page.module.css";

const Portfolio = () => {
  return (
    <>
      <Hero />

      <PortfolioSection
        title={
          <>
            <span className={`accent ${styles.sectionNormal}`}>
              Поліграфія і
            </span>{" "}
            широкоформатний друк
          </>
        }
        images={printingGallery}
        classNameSection={styles.sectionPrinting}
      />
      <PortfolioSection
        title={
          <>
            <span className={`accent ${styles.sectionNormal}`}>
              Оформлення вітрин і{" "}
            </span>
            декор інтер&apos;єру
          </>
        }
        images={printingGallery}
      />
      <PortfolioSection
        title={
          <>
            <span className={`accent ${styles.sectionNormal}`}>Зовнішня</span>{" "}
            реклама
          </>
        }
        images={printingGallery}
      />
      <PortfolioSection
        title={
          <>
            <span className={`accent ${styles.sectionNormal}`}>Нерекламна</span>{" "}
            продукція
          </>
        }
        images={printingGallery}
      />

      <CTA />
    </>
  );
};

export default Portfolio;
