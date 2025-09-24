import React from "react";
import { Link, useLocation } from "react-router-dom";
import logoNew from "/assets/img/logo new.png";
import logoNew1 from "/assets/img/logo new1.png";
import AdvertisementBanner from "@/components/AdvertisementBanner";

const HeaderSideBar = ({ className, ref }) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const headerStyle = queryParams.get("h");
  
  // Use logo new.png for home page (/ocean-cargo?h=style3), otherwise use logo new1.png
  const logoSrc = location.pathname === "/ocean-cargo" && headerStyle === "style3"
    ? logoNew
    : logoNew1;

  return (
    <div className={className}>
      <button className="cs_close" ref={ref ? ref : null}></button>
      <div className="cs_side_header_overlay"></div>
      <div className="cs_side_header_in">
        <div className="cs-sidebar-about-brand">
          <Link className="cs_site_branding" to="/">
            <img
              src={logoSrc}
              alt="MisrExpo Logo"
              style={{ height: 'auto', maxHeight: '100px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>
          <p>
            Contrary to popular belief, Lorem Ipsum is not simply random text.
          </p>
        </div>
        <div className="cs-sidebar-middle-area">
          <p>7 شارع عبد الله علي متفرع من شارع نوال - الدقي</p>
          <div className="cs-sidebar-emai-phone">
            <Link to="tel:0237606081" className="cs-text-style-h6">
              0237606081
            </Link>
            <Link to="mailto:promosignsadv@gmail.com" className="cs-text-style-h6">
              promosignsadv@gmail.com
            </Link>
          </div>
          <div className="cs-common-icon-style cs-sidebar-social">
            <ul>
              <li>
                <Link to="https://www.facebook.com/Promo.Signs3" target="_blank" rel="noopener noreferrer">
                  <i className="flaticon-facebook-app-symbol"></i>
                </Link>
              </li>
              <li>
                <Link to="#">
                  <i className="flaticon-linkedin-big-logo"></i>
                </Link>
              </li>
              <li>
                <Link to="#">
                  <i className="flaticon-twitter"></i>
                </Link>
              </li>
              <li>
                <Link to="#">
                  <i className="flaticon-instagram"></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar Advertisement */}
        <div className="cs-sidebar-ad-area px-6 py-4">
          <AdvertisementBanner size="sidebar" />
        </div>

        <div className="cs-sidebar-bottom-area">
          <form className="cs-logi-newsletter">
            <input
              className="cs-newsletter-email"
              type="email"
              placeholder="Enter Your Email Address"
              required
            />
            <button
              className="cs-newsletter-btn svg-left-to-right-animation-wrap"
              type="submit"
            >
              Subscribe
              <span className="svg-left-to-right-animation">
                <i className="flaticon-right-arrow"></i>
                <i className="flaticon-right-arrow"></i>
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HeaderSideBar;
