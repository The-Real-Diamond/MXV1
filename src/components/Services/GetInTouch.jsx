import React from "react";
import { Link } from "react-router-dom";

const GetInTouch = () => {
  return (
    <div className="cs-widget-item">
      <div className="cs-single-link">
        <div className="cs-widget-title">
          <h6>Get In Touch</h6>
        </div>
        <div className="cs-widget-get-touch">
          <p>We Believe That Advertising Can Empower Your Business.</p>
          <div className="email-phone-widget">
            <h6>
              <Link to="tel:0237606081">0237606081</Link>
            </h6>
            <h6>
              <Link to="mailto:promosignsadv@gmail.com">promosignsadv@gmail.com</Link>
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
