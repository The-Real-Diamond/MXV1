import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
// import { animationUtils } from "@/utils/animations";

const Values = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  
  const values = t("values.items", { returnObjects: true });



  const valueIcons = ['💪', '🎯', '🚀', '🔍']; // Icons for values

  return (
    <section style={{ 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Decoration */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '200px',
        height: '200px',
        background: 'linear-gradient(135deg, rgba(255, 102, 0, 0.1) 0%, rgba(255, 133, 51, 0.05) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '5%',
        width: '150px',
        height: '150px',
        background: 'linear-gradient(135deg, rgba(27, 54, 93, 0.1) 0%, rgba(42, 74, 107, 0.05) 100%)',
        borderRadius: '50%',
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
              ⭐ {isArabic ? 'قيمنا' : 'Our Values'}
            </div>
            
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: '700',
              color: '#2C2C2C',
              lineHeight: '1.2',
              marginBottom: '20px'
            }}>
              {t("values.title")}
            </h2>
            
            <p style={{
              fontSize: '1.125rem',
              color: '#666',
              maxWidth: '600px',
              margin: '0 auto 60px',
              lineHeight: '1.6'
            }}>
              {isArabic ? 'القيم التي توجه عملنا وتحدد هويتنا كمنصة رائدة' : 'The principles that guide our work and define our identity as a leading platform'}
            </p>
          </div>
        </div>
        
        <div className="row values-grid">
          {values.map((value, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-12 mb-4" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="enhanced-value-card" style={{ 
                background: 'white',
                borderRadius: '20px',
                padding: '40px 30px',
                textAlign: isArabic ? 'right' : 'left',
                boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                border: '1px solid rgba(255, 102, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)';
              }}
              >
                {/* Top border accent */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(135deg, #FF6600 0%, #FF8533 100%)',
                  transform: 'scaleX(0)',
                  transition: 'transform 0.3s ease'
                }}></div>
                
                <div className="value-icon" style={{ 
                  fontSize: '48px',
                  marginBottom: '24px',
                  display: 'block'
                }}>
                  {valueIcons[index % valueIcons.length]}
                </div>
                
                <h4 style={{ 
                  color: '#2C2C2C',
                  marginBottom: '16px',
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  lineHeight: '1.3'
                }}>
                  {value.title}
                </h4>
                
                <p style={{ 
                  color: '#666',
                  lineHeight: '1.6',
                  fontSize: '1rem',
                  margin: 0
                }}>
                  {value.description}
                </p>
                
                {/* Hover effect background */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(255, 102, 0, 0.02) 0%, rgba(255, 133, 51, 0.01) 100%)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  pointerEvents: 'none'
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="cs-section-height"></div>
    </section>
  );
};

export default Values;
