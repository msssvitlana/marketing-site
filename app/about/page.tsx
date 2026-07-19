import Achievements from "@/components/about/Achievements/Achievements";
import CompanyHistory from "@/components/about/CompanyHistory/CompanyHistory";
import CTA from "@/components/about/CTA/CTA";
import Hero from "@/components/about/Hero/Hero";
import Principles from "@/components/about/Principles/Principles";
import WhyChooseUs from "@/components/about/WhyChooseUs/WhyChooseUs";
import {
  companyAdvantages,
  companyPrinciples,
  companyStats,
} from "@/constants/company";

const About = () => {
  return (
    <>
      <Hero />

      <Achievements items={companyStats} />

      <CompanyHistory />

      <Principles items={companyPrinciples} />

      <WhyChooseUs items={companyAdvantages} />

      <CTA />
    </>
  );
};

export default About;
