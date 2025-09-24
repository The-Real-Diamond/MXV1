import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
// import { animationUtils } from "@/utils/animations";

const HowItWorks = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  
  const buyersSteps = t("howItWorks.buyers.steps", { returnObjects: true });
  const suppliersSteps = t("howItWorks.suppliers.steps", { returnObjects: true });



  return (
    <section style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255, 102, 0, 0.05) 0%, transparent 50%),
                         radial-gradient(circle at 80% 80%, rgba(27, 54, 93, 0.05) 0%, transparent 50%)`,
        zIndex: 0
      }}></div>

      <div className="cs-section-height"></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row">
          <div className="col-12 text-center" data-aos="fade-up">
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
              🔧 {isArabic ? 'كيف نعمل' : 'How It Works'}
            </div>
            
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: '700',
              color: '#2C2C2C',
              lineHeight: '1.2',
              marginBottom: '20px'
            }}>
              {t("howItWorks.title")}
            </h2>
            
            <p style={{
              fontSize: '1.125rem',
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto 60px',
              lineHeight: '1.6'
            }}>
              {isArabic ? 'عملية بسيطة وواضحة للمشترين والموردين' : 'A simple and clear process for buyers and suppliers'}
            </p>
          </div>
        </div>
        
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12 mb-4" data-aos="fade-right" data-aos-delay="200">
            <div className="enhanced-process-card" style={{
              background: 'white',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              border: '1px solid rgba(255, 102, 0, 0.1)',
              textAlign: isArabic ? 'right' : 'left',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Header */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '30px',
                flexDirection: isArabic ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                                      background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: isArabic ? '0' : '20px',
                    marginLeft: isArabic ? '20px' : '0'
                  }}>
                    <span style={{ fontSize: '24px' }}>🛒</span>
                  </div>
                <h3 style={{ 
                  margin: 0, 
                  fontSize: '1.5rem', 
                  fontWeight: '700',
                  color: '#2C2C2C'
                }}>
                  {t("howItWorks.buyers.title")}
                </h3>
              </div>

              {/* Steps */}
              <div className="process-steps">
                {buyersSteps.map((step, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                    padding: '16px',
                    background: 'rgba(255, 102, 0, 0.05)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 102, 0, 0.1)',
                    flexDirection: isArabic ? 'row-reverse' : 'row'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: isArabic ? '0' : '16px',
                      marginLeft: isArabic ? '16px' : '0',
                      flexShrink: 0
                    }}>
                      <span style={{ 
                        color: 'white', 
                        fontSize: '14px', 
                        fontWeight: '700' 
                      }}>
                        {index + 1}
                      </span>
                    </div>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '1rem',
                      lineHeight: '1.6',
                      color: '#2C2C2C',
                      fontWeight: '500'
                    }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-lg-6 col-md-12 mb-4">
            <div className="enhanced-process-card hiw-animate" data-animation="fadeInRight" data-delay="200" style={{
              background: 'white',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              border: '1px solid rgba(27, 54, 93, 0.1)',
              textAlign: isArabic ? 'right' : 'left',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Header */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '30px',
                flexDirection: isArabic ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                                      background: 'linear-gradient(135deg, #0F4C75 0%, #3282B8 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: isArabic ? '0' : '20px',
                    marginLeft: isArabic ? '20px' : '0'
                  }}>
                    <span style={{ fontSize: '24px' }}>🏭</span>
                  </div>
                <h3 style={{ 
                  margin: 0, 
                  fontSize: '1.5rem', 
                  fontWeight: '700',
                  color: '#2C2C2C'
                }}>
                  {t("howItWorks.suppliers.title")}
                </h3>
              </div>

              {/* Steps */}
              <div className="process-steps">
                {suppliersSteps.map((step, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                    padding: '16px',
                    background: 'rgba(27, 54, 93, 0.05)',
                    borderRadius: '12px',
                    border: '1px solid rgba(27, 54, 93, 0.1)',
                    flexDirection: isArabic ? 'row-reverse' : 'row'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, #0F4C75 0%, #3282B8 100%)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: isArabic ? '0' : '16px',
                      marginLeft: isArabic ? '16px' : '0',
                      flexShrink: 0
                    }}>
                      <span style={{ 
                        color: 'white', 
                        fontSize: '14px', 
                        fontWeight: '700' 
                      }}>
                        {index + 1}
                      </span>
                    </div>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '1rem',
                      lineHeight: '1.6',
                      color: '#2C2C2C',
                      fontWeight: '500'
                    }}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="row">
          <div className="col-12 text-center hiw-animate" data-animation="fadeInUp" data-delay="400">
            <div style={{
              background: 'linear-gradient(135deg, #F8F9FA 0%, #FFFFFF 100%)',
              borderRadius: '20px',
              padding: '40px',
              marginTop: '40px',
              border: '1px solid rgba(233, 236, 239, 0.5)'
            }}>
              <h4 style={{ 
                marginBottom: '20px',
                color: '#2C2C2C',
                fontSize: '1.5rem',
                fontWeight: '600'
              }}>
                {isArabic ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
              </h4>
              <p style={{ 
                marginBottom: '30px',
                color: '#666',
                fontSize: '1.125rem'
              }}>
                {isArabic ? 'انضم إلى آلاف المصنعين والمشترين الذين يثقون في منصتنا' : 'Join thousands of manufacturers and buyers who trust our platform'}
              </p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a 
                  href="#signup" 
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
                  <span>{isArabic ? 'ابدأ مجانًا' : 'Start Free'}</span>
                  <i className="flaticon-up-right-arrow"></i>
                </a>
                <a 
                  href="#contact" 
                  className="btn-misrexpo btn-outline"
                  style={{
                    padding: '16px 32px',
                    fontSize: '1.1rem',
                    borderRadius: '50px',
                    background: 'transparent',
                    border: '2px solid #DC2626',
                    color: '#DC2626',
                    textDecoration: 'none',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>{isArabic ? 'تواصل معنا' : 'Contact Us'}</span>
                  <i className="flaticon-phone-call"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cs-section-height"></div>
    </section>
  );
};

export default HowItWorks;
