import React from "react";
import classNames from "classnames";
import RevealImage from "@/components/RevealImage/RevealImage";
import TitleAnimation from "@/components/SectionTitle/TitleAnimation";
import { Link } from "react-router-dom";

const aboutData = {
  title: "Empowering Egyptian Manufacturing Through Digital Innovation",
  description:
    "MISREXPO is Egypt's premier B2B digital platform, revolutionizing how Egyptian manufacturers connect with global markets. We bridge the gap between local industrial excellence and international business opportunities through cutting-edge technology and comprehensive market access solutions.",
  image: "/assets/img/about-img-air.png",
  services: [
    "AI-Powered B2B Matching",
    "Virtual Exhibition Platform",
    "Market Intelligence & Analytics",
    "Export Facilitation Services",
    "Multi-Language Support",
    "Quality Verification System",
  ],
};

const AboutStyleTwo = ({ style }) => {
  const { title, description, image, services } = aboutData;

  const aboutwrapper = classNames("cs-about-wrapper-1 cs-about-2", {
    "cs-about-img-left0": style === "style2",
  });

  return (
    <>
      <div className="cs-section-height"></div>
      <div className="cs-about-style-2">
        <div className={aboutwrapper}>
          <div className="cs-about-wrap-in">
            <div className="container-fluid">
              <div className="row flex_end">
                <div className="col-xl-6 col-lg-12 col-md-12">
                  <div className="cs-about-img-area">
                    <RevealImage className={"horizontal"} image={image} />
                  </div>
                  <div className="container">
                    <div className="cs-about-list-wrap">
                      <ul className="two-column-grid">
                        {services.map((service, index) => (
                          <li key={index}>
                            <i className="flaticon-verified"></i>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-xl-6 col-lg-12 col-md-12">
                  <div className="cs-about-content-wrap">
                    <div className="cs-about-content-in">
                      <div className="cs-about-title">
                        <TitleAnimation>{title}</TitleAnimation>
                      </div>
                      <div className="cs-about-para">
                        <p>{description}</p>
                        <div className="cs-height-30"></div>
                        <p>{description}</p>
                      </div>
                      <div className="cs-primary-btn-wrap">
                        <div className="cs-primary-btn">
                          <Link to="/contact-us" className="cs-primary-btn-in">
                            <span>Contact Us</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutStyleTwo;
