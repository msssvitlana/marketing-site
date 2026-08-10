import Hero from "@/components/portfolio/Hero/Hero";

import PortfolioSections from "@/components/portfolio/PortfolioSections/PortfolioSections";
import CTA from "@/components/ui/CTA/CTA";

const Portfolio = () => {
  return (
    <>
      <Hero />

      <PortfolioSections />

      <CTA
        title="Плануєте подібний"
        accent="проєкт?"
        description="Зв'яжіться з нами — підберемо оптимальне рішення та реалізуємо його під ваші задачі."
      />
    </>
  );
};

export default Portfolio;
