import React from "react";
import HeroSliderTwo from "@/components/Slider/HeroSliderTwo";
import ExpertiseSection from "@/components/ExpertiseSection/ExpertiseSection";
import ServiceOfferList from "@/components/Services/ServiceOfferList";
import Testimonials from "@/components/Testimonial/Testimonials";
import Counter from "@/components/Counter/Counter";
import MovingTextSection from "@/components/MovingText/MovingTextSection";
import RecentNews from "@/components/Blogs/RecentNews";
import Partners from "@/components/Partners/Partners";
import MapFrom from "@/components/Contact/MapFrom";
import AboutStyleThree from "@/components/About/AboutStyleThree";
import CompanyFeatureVideoPlayer from "@/components/CompanyFeature/CompanyFeatureVideoPlayer";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Values from "@/components/Values/Values";
import AdvertisementBanner from "@/components/AdvertisementBanner";

const OceanCargo = () => {
  return (
    <>
      <HeroSliderTwo />

      {/* Advertisement Banner after Hero */}
      <div className="cs-section-height"></div>
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <AdvertisementBanner size="full-width" className="mb-8" />
        </div>
      </div>

      {/* <ExpertiseSection style="style2" /> */}
      <AboutStyleThree />

      {/* Advertisement Banner after About */}
      <div className="cs-section-height"></div>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <AdvertisementBanner size="medium" />
        </div>
      </div>

      <ServiceOfferList style={"style2"} />

      {/* Advertisement Banner after Services */}
      <div className="cs-section-height"></div>
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-8">
          <AdvertisementBanner size="large" />
        </div>
      </div>

      <HowItWorks />
      {/* <Counter />
      <Values />
      <MovingTextSection style={"style2"} />
      <Testimonials />
      <CompanyFeatureVideoPlayer />
      <RecentNews />
      <div className="cs-section-height"></div>
      <Partners />
      <div className="cs-section-height"></div>
      <MapFrom /> */}
    </>
  );
};

export default OceanCargo;
