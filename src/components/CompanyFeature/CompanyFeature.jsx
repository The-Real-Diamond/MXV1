import React from "react";
import FeatureItem from "./FeatureItem";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import RevealImage from "@/components/RevealImage/RevealImage";

const features = [
  {
    id: 1,
    title: "Platform Launch",
    year: "2023",
    description:
      "MISREXPO platform officially launched, connecting Egyptian manufacturers with global markets through innovative B2B matching technology.",
  },
  {
    id: 2,
    title: "Market Expansion",
    year: "2024",
    description:
      "Successfully expanded into African and European markets, facilitating over 500+ successful business partnerships and trade agreements.",
  },
  {
    id: 3,
    title: "AI Innovation",
    year: "2024",
    description:
      "Implemented advanced AI-powered matching algorithms and virtual exhibition technology, revolutionizing digital trade experiences.",
  },
];

const CompanyFeature = () => {
  return (
    <section>
      <div className="cs-section-height"></div>
      <div className="cs-com-feature-wrapper cs-style-1">
        <div className="container">
          <div className="row">
            <SectionTitle
              title={"MISREXPO's Journey of Innovation"}
              style={"style2"}
              to="/contact"
              rightLinkText="Contact Us"
            />
          </div>
        </div>

        <div className="cs-sec-title-height"></div>

        <div className="container-fluid">
          <div className="row cs_center">
            <div className="col-xl-6 col-lg-12">
              <div className="cs-com-fe-content-in">
                {features.map((feature) => (
                  <div key={feature.id}>
                    <FeatureItem feature={feature} />
                    {feature.id !== features.length && (
                      <div className="cs-height-60"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-xl-6 col-lg-12">
              <RevealImage
                image="/assets/img/company-feature-style-1.png"
                className="horizontal"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyFeature;
