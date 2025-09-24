import React from "react";
import ServiceItem from "./ServiceItem";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import servicesData from "@/jsonData/servicesData.json";
import { useTranslation } from "react-i18next";
import AdvertisementBanner from "@/components/AdvertisementBanner";

const HomeServicesSection = () => {
  const { t } = useTranslation();

  return (
    <section>
      <div className="cs-section-height"></div>
      <div className="cs-service-sec-wrapper cs-ser-style-1">
        <div className="cs-height-120"></div>
        <div className="container">
          <div className="row cap-text-white">
            <SectionTitle
              captext={t("services.title")}
              title={""}
              to={"/services"}
              rightLinkText="View More"
            />
            <div className="cs-sec-title-height"></div>
            <div className="cs-service-list-wrap">
              {servicesData.map((service, index) => (
                <div key={service.id}>
                  <ServiceItem service={service} />
                  {index < servicesData.length - 1 && (
                    <div className="cs-ser-border mb-50"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Advertisement Banner after Services */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center">
            <AdvertisementBanner size="large" />
          </div>
        </div>

        <div className="cs-height-120"></div>
      </div>
    </section>
  );
};

export default HomeServicesSection;
