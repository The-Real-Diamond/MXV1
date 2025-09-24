import React from "react";
import { useTranslation } from "react-i18next";
import { useSpring, animated, useTrail } from '@react-spring/web';
import { Link } from "react-router-dom";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import "./PortalUserTypes.scss";

const PortalUserTypes = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  const userTypes = t("portal.userTypes", { returnObjects: true });

  // Trail animation for cards
  const trail = useTrail(userTypes.length, {
    from: { opacity: 0, transform: 'translateY(60px) scale(0.95)' },
    to: { opacity: 1, transform: 'translateY(0px) scale(1)' },
    config: { tension: 280, friction: 60 },
    delay: 200,
  });

  // Header animation
  const headerAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(-30px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    config: { tension: 300, friction: 40 },
  });

  // Get registration link based on user type index
  const getRegistrationLink = (index) => {
    const links = [
      '/manufacturer-registration', // Manufacturer (index 0)
      '/buyer-registration',        // Buyer (index 1)
      '/service-provider-registration', // Service Provider (index 2)
      '/importer-registration'      // Importer (index 3)
    ];
    return links[index] || '/join-portal';
  };

  return (
    <section style={{ 
      position: 'relative', 
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      padding: '100px 0'
    }}>
      {/* Background Decorations */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '200px',
        height: '200px',
        background: 'linear-gradient(135deg, rgba(15, 76, 117, 0.05) 0%, rgba(220, 38, 38, 0.03) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '3%',
        width: '150px',
        height: '150px',
        background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.05) 0%, rgba(15, 76, 117, 0.03) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <animated.div style={headerAnimation}>
          <div className="row">
            <div className="col-12 text-center">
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
                🚀 {isArabic ? 'انضم للمنصة' : 'Join Our Platform'}
              </div>
              
              <SectionTitle
                title={t("portal.title")}
                captext={t("portal.subtitle")}
                style="style3"
              />
              
              <p style={{
                fontSize: '1.125rem',
                color: '#6B7280',
                maxWidth: '700px',
                margin: '0 auto 80px',
                lineHeight: '1.7',
                textAlign: isArabic ? 'right' : 'left'
              }}>
                {t("portal.description")}
              </p>
            </div>
          </div>
        </animated.div>
        
        <div className="row g-4">
          {trail.map((style, index) => {
            const userType = userTypes[index];
            return (
              <animated.div
                key={index}
                style={style}
                className="col-lg-3 col-md-6 col-sm-12"
              >
                <div 
                  className="portal-user-card"
                  style={{
                    textAlign: isArabic ? 'right' : 'left'
                  }}
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                >
                  {/* Card Header */}
                  <div className="card-header">
                    <div className="icon-wrapper">
                      <div className="icon-circle">
                        <span className="icon-emoji">{userType.icon}</span>
                      </div>
                      <div className="icon-glow"></div>
                    </div>
                    <div className="header-content">
                      <h3 className="user-type-title">{userType.title}</h3>
                      <p className="user-type-subtitle">{userType.subtitle}</p>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="card-content">
                    <div className="features-list">
                      {userType.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="feature-item">
                          <div className="feature-icon">
                            <i className="flaticon-verified"></i>
                          </div>
                          <span className="feature-text">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="benefits-section">
                      <h4 className="benefits-title">{t("portal.benefits")}</h4>
                      <div className="benefits-list">
                        {userType.benefits.map((benefit, benefitIndex) => (
                          <div key={benefitIndex} className="benefit-item">
                            <div className="benefit-dot"></div>
                            <span className="benefit-text">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="card-actions">
                    <Link 
                      to={getRegistrationLink(index)}
                      className="join-btn primary"
                      style={{
                        textDecoration: 'none',
                        color: 'inherit'
                      }}
                    >
                      <span>{t("portal.joinAs")} {userType.title}</span>
                      <i className="flaticon-right-arrow"></i>
                    </Link>
                    <button className="learn-more-btn secondary">
                      <span>{t("portal.learnMore")}</span>
                    </button>
                  </div>

                  {/* Card Background Effects */}
                  <div className="card-bg-effect"></div>
                  <div className="card-border-glow"></div>
                </div>
              </animated.div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <animated.div style={headerAnimation}>
          <div className="row">
            <div className="col-12 text-center" style={{ marginTop: '80px' }}>
              <div className="bottom-cta">
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: '700',
                  color: '#1F2937',
                  marginBottom: '16px'
                }}>
                  {t("portal.stillDeciding")}
                </h3>
                <p style={{
                  fontSize: '1.125rem',
                  color: '#6B7280',
                  marginBottom: '32px',
                  maxWidth: '600px',
                  margin: '0 auto 32px'
                }}>
                  {t("portal.contactHelp")}
                </p>
                <div className="cta-buttons">
                  <button className="btn-misrexpo btn-primary demo-btn">
                    <span>{t("portal.scheduleDemo")}</span>
                    <i className="flaticon-phone-call"></i>
                  </button>
                  <button className="btn-misrexpo btn-secondary contact-btn">
                    <span>{t("portal.contactSales")}</span>
                    <i className="flaticon-mail"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </animated.div>
      </div>
    </section>
  );
};

export default PortalUserTypes;

