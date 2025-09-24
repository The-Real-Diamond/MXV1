import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Parallax, EffectFade } from "swiper/modules";
import { gsap, useGSAP, SplitType } from "@/lib/gsapConfig.JS";
import { useTranslation } from "react-i18next";
// import { animationUtils } from "@/utils/animations";

const slideImages = [
  "/assets/img/hero/ocean_hero_slider_1.jpg",
  "/assets/img/hero/ocean_hero_slider_2.jpg",
  "/assets/img/hero/ocean_hero_slider_3.jpg",
];

const HeroSliderTwo = () => {
  const { t, i18n } = useTranslation();
  const swiperRef = useRef(null);
  const containerRef = useRef(null);
  const logiSplitRef = useRef(null);
  
  const slides = t("hero.slides", { returnObjects: true });
  const isArabic = i18n.language?.startsWith("ar");

  // Animate text content only once on mount
  useGSAP(
    () => {
      if (!logiSplitRef.current) return;

      const childSplit = new SplitType(logiSplitRef.current, {
        type: "lines",
        lineClass: "split-child",
      });

      gsap.set(childSplit.lines, { overflow: "hidden" });
      gsap.from(childSplit.lines, {
        duration: 1.5,
        yPercent: 100,
        ease: "power4",
        stagger: 0.1,
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <section ref={containerRef} style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      {/* Background Image Slider with Fade Effect - Full Width */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh',
        zIndex: 1,
        marginLeft: 'calc(-50vw + 50%)'
      }}>
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay, Parallax, EffectFade]}
          effect="fade"
          speed={1000}
          parallax={true}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="swiper-wrapper"
          style={{ width: '100%', height: '100%' }}
        >
          {slideImages.map((image, index) => (
            <SwiperSlide key={index} style={{ width: '100%', height: '100%' }}>
              <div 
                className="slider-image"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%'
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Content Overlay - Full Width with Gradient Overlay */}
      <div style={{ 
        position: 'relative', 
        zIndex: 2, 
        width: '100%', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 5%',
        paddingTop: '80px', /* Add extra padding to prevent navbar overlap */
        background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)'
      }}>
        <div className="enhanced-hero-content" style={{ 
          textAlign: isArabic ? 'right' : 'left', 
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div className="hero-badge animate-on-scroll" data-animation="fadeInDown" style={{ marginBottom: '24px' }}>
            <span style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '12px 24px',
              borderRadius: '50px',
              color: 'white',
              fontSize: '14px',
              fontWeight: '600',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
              display: 'inline-block'
            }}>
              🇪🇬 {t("brand.tagline")}
            </span>
          </div>
          
          <h1 
            className="enhanced-hero-title logi-splite" 
            ref={logiSplitRef}
            data-aos="fade-up" 
            data-aos-delay="200" 
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: '800',
              color: 'white',
              lineHeight: '1.1',
              marginBottom: '24px',
              marginTop: '0',
              textShadow: '2px 2px 12px rgba(0,0,0,0.8), 0 0 24px rgba(0,0,0,0.6)',
              letterSpacing: '-0.02em'
            }}
          >
            {slides[0]?.title || "أهلا ومرحبا بك في مصر اكسبو"}
          </h1>
          
          <p className="enhanced-hero-subtitle" data-aos="fade-up" data-aos-delay="400" style={{
            fontSize: 'clamp(1rem, 2vw, 1.3rem)',
            color: 'rgba(255, 255, 255, 0.95)',
            lineHeight: '1.6',
            marginBottom: '36px',
            maxWidth: '700px',
            textShadow: '1px 1px 6px rgba(0,0,0,0.7)',
            fontWeight: '400'
          }}>
            {slides[0]?.subtitle || "مصر اكسبو بوابة ذكية للوصول الى الصناعات المصرية"}
          </p>
          
          <div className="enhanced-hero-buttons" data-aos="fade-up" data-aos-delay="600" style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            alignItems: 'center',
            marginBottom: '60px'
          }}>
            <Link 
              to="/services" 
              className="btn-misrexpo btn-primary"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                boxShadow: '0 8px 32px rgba(220, 38, 38, 0.4)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 12px 40px rgba(220, 38, 38, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 32px rgba(220, 38, 38, 0.4)';
              }}
            >
              <span>سجل مصنعك واعرض منتجاتك</span>
              <i className="flaticon-up-right-arrow btn-icon" style={{ fontSize: '14px' }}></i>
            </Link>
            
            <Link 
              to="/about" 
              className="btn-misrexpo btn-ghost"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                borderRadius: '50px',
                background: 'rgba(255, 255, 255, 0.15)',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.25)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span>سجل الآن</span>
              <i className="flaticon-play-button btn-icon" style={{ fontSize: '14px' }}></i>
            </Link>
          </div>
          
          {/* Enhanced Trust indicators */}
          <div className="hero-trust-indicators animate-on-scroll" data-animation="fadeInUp" data-delay="800" style={{
            display: 'flex',
            gap: '40px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            <div style={{ 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '14px',
              textAlign: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              minWidth: '120px'
            }}>
              <strong style={{ 
                color: '#DC2626', 
                fontSize: '28px', 
                display: 'block', 
                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                marginBottom: '6px',
                fontWeight: '800'
              }}>2500+</strong>
              {isArabic ? 'عدد المصانع في مصر' : 'Number of Factories in Egypt'}
            </div>
            <div style={{ 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '14px',
              textAlign: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              minWidth: '120px'
            }}>
              <strong style={{ 
                color: '#0F4C75', 
                fontSize: '28px', 
                display: 'block', 
                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                marginBottom: '6px',
                fontWeight: '800'
              }}>5000+</strong>
              {isArabic ? 'عدد المنتجات المعروضة' : 'Number of Products Displayed'}
            </div>
            <div style={{ 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '14px',
              textAlign: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              minWidth: '120px'
            }}>
              <strong style={{ 
                color: '#F59E0B', 
                fontSize: '28px', 
                display: 'block', 
                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                marginBottom: '6px',
                fontWeight: '800'
              }}>50+</strong>
              {isArabic ? 'عدد القطاعات الصناعية' : 'Number of Industrial Sectors'}
            </div>
            <div style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: '14px',
              textAlign: 'center',
              padding: '16px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              minWidth: '120px'
            }}>
              <strong style={{
                color: '#10B981',
                fontSize: '28px',
                display: 'block',
                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                marginBottom: '6px',
                fontWeight: '800'
              }}>150+</strong>
              {isArabic ? 'عدد الدول المستهدفة' : 'Number of Target Countries'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSliderTwo;
