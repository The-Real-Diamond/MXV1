import React from "react";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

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

const ContactAllContent = ({ style }) => {
  return (
    <section>
      <div className="cs-contact-page-content">
        <div className="container-fluid">
          <div className="row cs_center">
            <div className="col-xl-5">
              <ContactInfo contactData={contactData} />
            </div>
            <div className="col-xl-7">
              <ContactForm style={style} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactAllContent;
