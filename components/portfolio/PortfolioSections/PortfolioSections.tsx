import { portfolioSections } from "@/constants/portfolio";
import styles from "./PortfolioSections.module.css";
import PortfolioSection from "../PortfolioSection/PortfolioSection";

const PortfolioSections = () => {
  return (
    <ul className={styles.sectionsList} aria-label="Розділи портфоліо">
      {portfolioSections.map(({ id, anchor, accent, title, images }) => (
        <li className={styles.sectionItem} key={id}>
          <PortfolioSection
            anchor={anchor}
            accent={accent}
            title={title}
            images={images}
          />
        </li>
      ))}
    </ul>
  );
};

export default PortfolioSections;
