import React from "react";
import PricingPlan from "./PricingPlan";
import SectionTitle from "@/components/SectionTitle/SectionTitle";

const pricingData = [
  {
    id: 1,
    title: "Starter Plan",
    subtitle: "Perfect for small businesses",
    price: 99,
    features: [
      "Up to 50 product listings",
      "Basic buyer-seller matching",
      "Email support",
      "Monthly market insights report",
      "Access to Egyptian suppliers database",
      "Basic analytics dashboard",
    ],
  },
  {
    id: 2,
    title: "Professional Plan",
    subtitle: "Ideal for growing companies",
    price: 299,
    features: [
      "Up to 200 product listings",
      "Advanced matching algorithms",
      "Priority customer support",
      "Weekly market insights report",
      "Full suppliers & buyers database",
      "Advanced analytics & reporting",
      "Virtual exhibition participation",
      "Custom branding options",
    ],
  },
  {
    id: 3,
    title: "Enterprise Plan",
    subtitle: "For large corporations",
    price: "Custom",
    features: [
      "Unlimited product listings",
      "AI-powered matching system",
      "Dedicated account manager",
      "Daily market intelligence",
      "Exclusive supplier partnerships",
      "Custom integration solutions",
      "Private virtual exhibitions",
      "White-label platform options",
      "API access & customization",
      "Priority market expansion support",
    ],
  },
];

const PricingSection = () => {
  return (
    <section>
      <div className="cs-pricing-wrap">
        <div className="cs-pricing-in">
          <div className="cs-height-120"></div>
          <div className="container">
            <div className="row">
              <div className="col-12 text-center mb-5">
                <SectionTitle
                  captext={"Pricing Plans"}
                  title={"Choose Your Path to Global Success"}
                  style="style3"
                />
              </div>
            </div>
            <div className="row">
              {pricingData.map((item, index) => (
                <div className="col-xl-4 col-lg-6" key={item.id}>
                  <PricingPlan
                    title={item.title}
                    price={item.price}
                    features={item.features}
                    subtitle={item.subtitle}
                    index={index}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="cs-height-120"></div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
