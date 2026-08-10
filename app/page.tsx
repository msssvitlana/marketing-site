import Hero from "@/components/home/Hero/Hero";
import AboutCompany from "@/components/home/AboutCompany/AboutCompany";
import Services from "@/components/home/Services/Services";
import WorkProcess from "@/components/home/WorkProcess/WorkProcess";

import {
  companyFeatures,
  companyServices,
  workProcess,
} from "@/constants/company";
import CTA from "@/components/ui/CTA/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <AboutCompany companyFeatures={companyFeatures} />
      <Services companyServices={companyServices} />
      <WorkProcess companyWorkProcess={workProcess} />
      <CTA
        title="Маєте ідею?"
        accent="Реалізуємо її разом"
        description="Зв'яжіться з нами та отримайте безкоштовну консультацію від наших експертів."
      />
    </>
  );
};

export default Home;
