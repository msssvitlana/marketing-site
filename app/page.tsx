import Hero from "@/components/home/Hero/Hero";
import AboutCompany from "@/components/home/AboutCompany/AboutCompany";
import Services from "@/components/home/Services/Services";
import WorkProcess from "@/components/home/WorkProcess/WorkProcess";
import CTA from "@/components/home/CTA/CTA";

import {
  companyFeatures,
  companyServices,
  workProcess,
} from "@/constants/company";

const Home = () => {
  return (
    <>
      <Hero />
      <AboutCompany companyFeatures={companyFeatures} />
      <Services companyServices={companyServices} />
      <WorkProcess companyWorkProcess={workProcess} />
      <CTA />
    </>
  );
};

export default Home;
