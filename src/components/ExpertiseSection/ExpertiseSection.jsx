import React from "react";
import classNames from "classnames";
import { useTranslation } from "react-i18next";

const ExpertiseSection = ({ style }) => {
  const { t, i18n } = useTranslation();
  const services = t("expertise.items", { returnObjects: true });
  const isArabic = i18n.language?.startsWith("ar");
  
  const expertiseWrap = classNames("cs-expertise-wrap expert-area-style-1", {
    "expert-area-no-bg": style === "style2",
    "expert-full-zig": style === "style3",
  });
  return (
    <section>
      <div className="cs-section-height"></div>
      <div className={expertiseWrap}>
        <div className="container-fluid">
          <div className="row">
            <div className="cs-expert-area-content">
              {services.map((service, index) => (
                <div key={index} className="cs-expert-area-item">
                  <div className="cs-exp-icon-title">
                    <div className="cs-exp-icon svg-left-to-right-animation-wrap">
                      <span className="svg-left-to-right-animation">
                        <i className={service.icon}></i>
                        <i className={service.icon}></i>
                      </span>
                    </div>
                    <div className="cs-exp-title">
                      <h5 style={{ textAlign: isArabic ? 'right' : 'left' }}>{service.title}</h5>
                    </div>
                  </div>
                  <div className="cs-exp-text">
                    <p style={{ textAlign: isArabic ? 'right' : 'left' }}>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
