import React from "react";
import { Link } from "react-router-dom";
import ContactInfo from "./ContactInfo";
import MapHotspot from "./MapHotspot";

const contactData = {
  title: "Get In Touch",
  description:
    "We Believe That Advertising Can Empower Your Business As Well As Changing The WAY People See You In The Market.",
  offices: [
    {
      title: "Main Office",
      address: "7 شارع عبد الله علي متفرع من شارع نوال - الدقي",
      phone: "0237606081",
      email: "promosignsadv@gmail.com",
    },
    {
      title: "Contact Numbers",
      address: "Giza, Egypt",
      phone: "01149400042 / 01279796719",
      email: "promosignsadv@gmail.com",
    },
  ],
};

const TouchMap = () => {
  return (
    <section>
      <div className="cs-section-height"></div>
      <div className="cs-contact-page-content">
        <div className="container-fluid">
          <div className="row cs_center">
            <div className="col-xl-5">
              <ContactInfo contactData={contactData} />
              <div className="cs-height-50"></div>

              <div className="cs-primary-btn">
                <Link to="/contact-us">
                  Contact Us
                  <i className="flaticon-right-arrow"></i>
                </Link>
              </div>
            </div>
            <div className="col-xl-7">
              <MapHotspot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TouchMap;
