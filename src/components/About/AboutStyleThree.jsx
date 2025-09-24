import React, { useEffect } from "react";
import RevealImage from "@/components/RevealImage/RevealImage";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
// import { animationUtils } from "@/utils/animations";

const AboutStyleThree = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  
  const title = t("about.title");
  const description = t("about.description");
  const services = t("about.services", { returnObjects: true });
  const buttonText = t("about.button");
  const image = "/assets/img/ocean-cargo/ocean-cargo-about-img.png";


  return (
    <>
      <div className="cs-section-height"></div>
      <div className="cs-about-style-2">
        <div className="cs-about-wrapper-1 cs-about-2 cs-about-img-left0">
          <div className="cs-about-wrap-in">
            <div className="container-fluid">
              <div className="row align-items-center">
                <div className="col-xl-6 col-lg-12 col-md-12 order-xl-2">
                  <div className="enhanced-about-content" data-aos="fade-right" data-aos-delay="200" style={{ textAlign: isArabic ? 'right' : 'left' }}>
                    {/* Section Badge */}
                    <div className="section-badge" style={{
                      background: 'linear-gradient(135deg, #0F4C75 0%, #3282B8 100%)',
                      color: 'white',
                      padding: '8px 20px',
                      borderRadius: '30px',
                      fontSize: '14px',
                      fontWeight: '600',
                      display: 'inline-block',
                      marginBottom: '20px'
                    }}>
                      🏭 {isArabic ? 'من نحن' : 'About Us'}
                    </div>
                    
                    <h2 className="enhanced-about-title" style={{
                      fontSize: 'clamp(2rem, 4vw, 3rem)',
                      fontWeight: '700',
                      color: '#2C2C2C',
                      lineHeight: '1.2',
                      marginBottom: '24px'
                    }}>
                      {title}
                    </h2>
                    
                    <p className="enhanced-about-description" style={{
                      fontSize: '1.125rem',
                      lineHeight: '1.6',
                      color: '#666',
                      marginBottom: '40px'
                    }}>
                      {description}
                    </p>
                    
                    {/* <div className="enhanced-about-features about-animate" data-animation="staggerFadeInUp" data-delay="200">
                      {services.slice(0, 3).map((service, index) => (
                        <div key={index} className="feature-item" style={{
                          display: 'flex',
                          alignItems: 'center',
                          marginBottom: '16px',
                          padding: '12px 0'
                        }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: isArabic ? '0' : '16px',
                            marginLeft: isArabic ? '16px' : '0',
                            flexShrink: 0
                          }}>
                            <i className="flaticon-verified" style={{ color: 'white', fontSize: '16px' }}></i>
                          </div>
                          <span style={{
                            fontSize: '1rem',
                            fontWeight: '600',
                            color: '#2C2C2C'
                          }}>
                            {service}
                          </span>
                        </div>
                      ))}
                    </div> */}
                    
                    <div className="enhanced-about-cta about-animate" data-animation="fadeInUp" data-delay="400">
                      <Link 
                        to="/contact-us" 
                        className="btn-misrexpo btn-primary"
                        style={{
                          padding: '16px 32px',
                          fontSize: '1.1rem',
                          borderRadius: '50px',
                          background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                          color: 'white',
                          textDecoration: 'none',
                          fontWeight: '600',
                          boxShadow: '0 8px 32px rgba(220, 38, 38, 0.3)',
                          transition: 'all 0.3s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span>{buttonText}</span>
                        <i className="flaticon-up-right-arrow" style={{ fontSize: '16px' }}></i>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="col-xl-6 col-lg-12 col-md-12 order-xl-1">
                  <div className="cs-about-img-area" data-aos="fade-left" data-aos-delay="100">
                    <RevealImage className={"horizontal"} image={image} />
                  </div>
                  {/* <div className="container">
                    <div className="cs-about-list-wrap">
                      <ul className="two-column-grid">
                        {services.slice(3).map((service, index) => (
                          <li key={index} style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '12px',
                            fontSize: '1rem',
                            fontWeight: '500',
                            color: '#1F2937'
                          }}>
                            <i className="flaticon-verified" style={{
                              color: '#DC2626',
                              marginRight: isArabic ? '0' : '12px',
                              marginLeft: isArabic ? '12px' : '0',
                              fontSize: '16px'
                            }}></i>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutStyleThree;
