import React from "react";
import classNames from "classnames";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import DynamicBackground from "@/components/DynamicBackground/DynamicBackground";
import ServiceOfferItem from "./ServiceOfferItem";
import { useTranslation } from "react-i18next";

const serviceImages = [
  "/assets/img/air-freight/service-item-bg-img.jpg",
  "/assets/img/air-freight/service-item-bg-img2.jpg",
  "/assets/img/air-freight/service-item-bg-img3.jpg",
  "/assets/img/air-freight/service-item-bg-img4.jpg",
];

const ServiceOfferList = ({ style }) => {
  const { t } = useTranslation();
  const services = t("services.items", { returnObjects: true });
  
  const serviceitemsfullw = classNames("cs-service-items-fullw cs_bg", {
    "cs-maxw-1720": style === "style2",
  });
  return (
    <section>
      <div className="cs-section-height"></div>
      <div className="cs-service-style2-wrap">
        <div className="container">
          <div className="row">
            <SectionTitle
              title={t("services.title")}
              captext={t("services.subtitle")}
              style={"style3"}
            />
            <div className="cs-sec-title-height"></div>
          </div>
        </div>

        <DynamicBackground
          className={serviceitemsfullw}
          dataSrc="/assets/img/full-w-video-thumbnail.jpg"
        >
          <div className="cs-service-items-in">
            <div className="container-fluid">
              <div className="row">
                {services.map((service, index) => (
                  <div className="col-lg-3 col-md-6" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                    <ServiceOfferItem 
                      service={{
                        id: index + 1,
                        iconClass: "flaticon-up-right-arrow",
                        title: service.title,
                        description: service.description,
                        imageSrc: serviceImages[index % serviceImages.length],
                      }} 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DynamicBackground>
      </div>
    </section>
  );
};

export default ServiceOfferList;
