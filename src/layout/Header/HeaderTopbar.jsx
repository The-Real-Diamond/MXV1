import React from "react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";

const HeaderTopbar = () => {
  const { t } = useTranslation();
  
  return (
    <div className="cs_logi_topbar">
      <div className="container-fluid">
        <div className="cs-topbar-container">
          <div className="cs-topbar-left" style={{ flex: 1 }}>
            <div className="enhanced-contact-info" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '30px',
              flexWrap: 'wrap'
            }}>
              <div className="contact-item" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <i className="flaticon-mail" style={{
                  color: '#0F4C75',
                  fontSize: '16px'
                }}></i>
                <Link to="mailto:promosignsadv@gmail.com" style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}>
                  <span className="cs-small-text cs-color-black" style={{
                    fontWeight: '500',
                    fontSize: '14px'
                  }}>
                    promosignsadv@gmail.com
                  </span>
                </Link>
              </div>
              <div className="contact-item" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <i className="flaticon-phone-call" style={{
                  color: '#DC2626',
                  fontSize: '16px'
                }}></i>
                <Link to="tel:0237606081" style={{
                  textDecoration: 'none',
                  color: 'inherit'
                }}>
                  <span className="cs-small-text cs-color-black" style={{
                    fontWeight: '500',
                    fontSize: '14px'
                  }}>
                    0237606081
                  </span>
                </Link>
              </div>
              <div className="tagline-item" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginLeft: '20px'
              }}>
                <span style={{ fontSize: '16px' }}>🇪🇬</span>
                <span className="cs-small-text" style={{
                  color: '#6B7280',
                  fontSize: '13px',
                  fontStyle: 'italic'
                }}>
                  {t("brand.tagline")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopbar;
