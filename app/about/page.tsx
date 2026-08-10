import Achievements from "@/components/about/Achievements/Achievements";
import CompanyHistory from "@/components/about/CompanyHistory/CompanyHistory";
import Hero from "@/components/about/Hero/Hero";
import Principles from "@/components/about/Principles/Principles";
import WhyChooseUs from "@/components/about/WhyChooseUs/WhyChooseUs";
import CTA from "@/components/ui/CTA/CTA";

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

      <CTA
        title="Втілимо вашу ідею"
        accent="разом"
        description="Зв’яжіться з нами, щоб обговорити ваш проєкт."
      />
    </>
  );
};

export default About;
