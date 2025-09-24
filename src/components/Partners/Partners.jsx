import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const Partners = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  // Partner logos - using placeholder images
  const partners = [
    {
      id: 1,
      name: "Egyptian Steel Company",
      logo: "/assets/img/brand/brand-1.png"
    },
    {
      id: 2,
      name: "Alexandria Textiles",
      logo: "/assets/img/brand/brand-2.png"
    },
    {
      id: 3,
      name: "Cairo Chemicals",
      logo: "/assets/img/brand/brand-3.png"
    },
    {
      id: 4,
      name: "Nile Furniture",
      logo: "/assets/img/brand/brand-4.png"
    },
    {
      id: 5,
      name: "Red Sea Exports",
      logo: "/assets/img/brand/brand-5.png"
    },
    {
      id: 6,
      name: "Delta Industries",
      logo: "/assets/img/brand/brand-6.png"
    },
    {
      id: 7,
      name: "Suez Manufacturing",
      logo: "/assets/img/brand/brand-1.png"
    },
    {
      id: 8,
      name: "Pharaoh Plastics",
      logo: "/assets/img/brand/brand-2.png"
    }
  ];



  return (
    <section style={{ 
      background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '80px 0'
    }}>
      {/* Background Decoration */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '150px',
        height: '150px',
        background: 'linear-gradient(135deg, rgba(15, 76, 117, 0.05) 0%, rgba(220, 38, 38, 0.03) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        width: '100px',
        height: '100px',
        background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.05) 0%, rgba(15, 76, 117, 0.03) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }}></div>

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
              🤝 {isArabic ? 'شركاؤنا' : 'Our Partners'}
            </div>
            
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: '700',
              color: '#1F2937',
              lineHeight: '1.2',
              marginBottom: '20px'
            }}>
              {isArabic ? 'شركاء النجاح' : 'Trusted Partners'}
            </h2>
            
            <p style={{
              fontSize: '1.125rem',
              color: '#6B7280',
              maxWidth: '600px',
              margin: '0 auto 60px',
              lineHeight: '1.6'
            }}>
              {isArabic 
                ? 'نفخر بشراكتنا مع الشركات الرائدة في الصناعة المصرية والدولية' 
                : 'We are proud to partner with leading companies in Egyptian and international industry'
              }
            </p>
          </div>
        </div>
        
        {/* Partners Logos Scrolling Section */}
        <div className="row" data-aos="fade-up" data-aos-delay="200">
          <div className="col-12">
            <div className="partners-scroll-container" style={{
              overflow: 'hidden',
              background: 'white',
              borderRadius: '20px',
              padding: '40px 0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              border: '1px solid rgba(233, 236, 239, 0.5)'
            }}>
              <div className="partners-scroll-track" style={{
                display: 'flex',
                gap: '60px',
                alignItems: 'center'
              }}>
                {/* First set of logos */}
                {partners.map((partner) => (
                  <div 
                    key={`first-${partner.id}`}
                    className="partner-logo" 
                    style={{
                      minWidth: '160px',
                      height: '80px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f8f9fa',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      border: '2px solid transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.borderColor = '#0F4C75';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(15, 76, 117, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: '120px',
                      height: '50px',
                      background: `linear-gradient(135deg, #0F4C75 0%, #3282B8 100%)`,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '12px',
                      textAlign: 'center',
                      padding: '0 8px'
                    }}>
                      {partner.name}
                    </div>
                  </div>
                ))}
                
                {/* Duplicate set for seamless scrolling */}
                {partners.map((partner) => (
                  <div 
                    key={`second-${partner.id}`}
                    className="partner-logo" 
                    style={{
                      minWidth: '160px',
                      height: '80px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f8f9fa',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      border: '2px solid transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.borderColor = '#DC2626';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(220, 38, 38, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: '120px',
                      height: '50px',
                      background: `linear-gradient(135deg, #DC2626 0%, #EF4444 100%)`,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '12px',
                      textAlign: 'center',
                      padding: '0 8px'
                    }}>
                      {partner.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="row">
          <div className="col-12 text-center" data-aos="fade-up" data-aos-delay="400" style={{ marginTop: '60px' }}>
            <h4 style={{ 
              marginBottom: '20px',
              color: '#1F2937',
              fontSize: '1.5rem',
              fontWeight: '600'
            }}>
              {isArabic ? 'هل تريد أن تصبح شريكًا؟' : 'Want to Become a Partner?'}
            </h4>
            <p style={{ 
              marginBottom: '30px',
              color: '#6B7280',
              fontSize: '1.125rem'
            }}>
              {isArabic 
                ? 'انضم إلى شبكة شركائنا واستفد من فرص التعاون المتميزة' 
                : 'Join our partner network and benefit from exclusive collaboration opportunities'
              }
            </p>
            <a 
              href="/contact-us" 
              className="btn-misrexpo btn-primary"
              style={{
                padding: '16px 32px',
                fontSize: '1.1rem',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #0F4C75 0%, #3282B8 100%)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                boxShadow: '0 8px 32px rgba(15, 76, 117, 0.3)',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>{isArabic ? 'تواصل معنا' : 'Partner With Us'}</span>
              <i className="flaticon-up-right-arrow"></i>
            </a>
          </div>
        </div>
      </div>
      

    </section>
  );
};

export default Partners;
