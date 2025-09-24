import React from "react";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import Partners from "@/components/Partners/Partners";
import MovingTextSection from "@/components/MovingText/MovingTextSection";
import CompanyFeature from "@/components/CompanyFeature/CompanyFeature";
import ExpertiseSection from "@/components/ExpertiseSection/ExpertiseSection";
import Counter from "@/components/Counter/Counter";
import Testimonials from "@/components/Testimonial/Testimonials";
import CtaSection from "@/components/CtaSection/CtaSection";
import AboutStyleTwo from "@/components/About/AboutStyleTwo";
import FullWidthVideo from "@/components/VideoSection/FullWidthVideo";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Values from "@/components/Values/Values";

function About() {
  return (
    <>
      <BreadCrumb title={"About MISREXPO"} />
      <Partners />
      <MovingTextSection />
      <CompanyFeature />
      <ExpertiseSection style={"style2"} />
      <FullWidthVideo />
      <Counter style={"style2"} />
      <AboutStyleTwo />
      <HowItWorks />
      <Values />
      <Testimonials />
      <CtaSection style={"style2"} />
    </>
  );
}

export default About;
