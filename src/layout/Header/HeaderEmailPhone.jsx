import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const HeaderEmailPhone = () => {
  const { t } = useTranslation();
  
  return (
    <div className="cs-header-emai-phone">
      <div className="cs-topbar-email">
        <div className="cs-email">
          <Link to="mailto:info@misrexpo.com">info@misrexpo.com</Link>
        </div>
      </div>
      <Link to="/join-portal" className="cs-header-phone">
        <div className="cs-header-phone-content">
          <div className="cs-header-phone-in">
            <div className="cs-header-phone-icon">
              <i className="flaticon-up-right-arrow"></i>
            </div>
            <div className="cs-header-phone-number">
              <span>{t("portal.joinButton")}</span>
              <div>
                <h6 className="cs-text-style-h6 cs-text_b_line">
                  {t("portal.getStarted")}
                </h6>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};
export default HeaderEmailPhone;
