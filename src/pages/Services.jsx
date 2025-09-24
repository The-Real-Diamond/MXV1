import React from "react";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import ServicesSection from "@/components/Services/ServicesSection";
import Testimonials from "@/components/Testimonial/Testimonials";
import ExpertiseSection from "@/components/ExpertiseSection/ExpertiseSection";
import Counter from "@/components/Counter/Counter";
import CtaSection from "@/components/CtaSection/CtaSection";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Values from "@/components/Values/Values";

const Services = () => {
  return (
    <>
      <BreadCrumb title={"Platform Services"} />
      <ServicesSection />
      <HowItWorks />
      <Values />
      <ExpertiseSection style="style3" />
      <Testimonials />
      <Counter style="style2" />
      <CtaSection style="style3" />
    </>
  );
};

export default Services;
