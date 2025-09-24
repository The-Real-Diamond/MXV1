import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { Autoplay, EffectFade } from "swiper/modules";
import { gsap, useGSAP, SplitType } from "@/lib/gsapConfig.JS";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 0,
    title: "Efficient and Reliable Logistics Solutions",
    image: "/assets/img/hero/home_1_hero_slider_2.jpg",
    thumb: "/assets/img/hero-slider-thumb-2.jpg",
    label: "Ocean Freight",
  },
  {
    id: 1,
    title: "Trusted and Efficient Supply Chain Logistics",
    image: "/assets/img/hero/home_1_hero_slider_3.jpg",
    thumb: "/assets/img/hero-slider-thumb-1.jpg",
    label: "Air Freight",
  },
  {
    id: 2,
    title: "Efficient Supply Chain Logistics",
    image: "/assets/img/hero/home_1_hero_slider_1.jpg",
    thumb: "/assets/img/hero-slider-thumb.jpg",
    label: "Land Transport",
  },
];

const HeroSlider = () => {
  const container = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef(null);
  const swiperInstanceRef = useRef(null);
  const logiSplitRef = useRef(null);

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
      scope: container,
    }
  );

  return (
    <section ref={container} style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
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
          ref={swiperRef}
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={1000}
          loop={slides.length > 2}
          autoplay={
            slides.length > 2
              ? { delay: 5000, disableOnInteraction: false }
              : false
          }
          onSwiper={(swiper) => (swiperInstanceRef.current = swiper)}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          style={{ width: '100%', height: '100%' }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id} style={{ width: '100%', height: '100%' }}>
              <div 
                className="cs-hero-slider-img slider-image"
                style={{
                  backgroundImage: `url(${slide.image})`,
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

      {/* Content Overlay */}
      <div className="cs-hero-slider-wrap cs-hero-home-1" style={{ position: 'relative', zIndex: 2, minHeight: '100vh' }}>
        <div className="cs-hero-slider-content-wrap">
          {/* Slider Controls */}
          <div className="cs-hero-slider-instrument">
            <div className="cs-hero-slider-controller">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`slider-controler-item ${
                    activeSlide === index ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveSlide(index);
                    swiperInstanceRef.current?.slideTo(index);
                  }}
                >
                  <h6>{`0${index + 1}`}</h6>
                  <p>{slide.label}</p>
                </div>
              ))}
            </div>

            {/* Thumbnails */}
            <div className="cs-hero-slider-thumb">
              <div className="cs-thumb-in">
                {slides.map((slide, index) => (
                  <div key={slide.id} className="cs-hero-thumb-item">
                    <img
                      src={slide.thumb}
                      alt="LogiHub"
                      className="hero-thumb"
                      onClick={() => {
                        setActiveSlide(index);
                        swiperInstanceRef.current?.slideTo(index);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Static Content with Background Image Slider */}
          <div className="cs-hero-slider-content">
            <div className="swiper-slide cs_center" style={{ position: 'relative', minHeight: '100vh' }}>
              {/* Static Content Overlay */}
              <div className="cs-hero-slide-content" style={{ 
                position: 'relative', 
                zIndex: 2, 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'center', 
                alignItems: 'center',
                minHeight: '100vh',
                textAlign: 'center',
                padding: '0 20px'
              }}>
                <div className="cs-hero-title">
                  <h1
                    className="logi-splite"
                    ref={logiSplitRef}
                    style={{
                      color: 'white',
                      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                      fontWeight: '800',
                      lineHeight: '1.1',
                      marginBottom: '24px',
                      textShadow: '2px 2px 8px rgba(0,0,0,0.8)'
                    }}
                  >
                    Efficient and Reliable Logistics Solutions
                  </h1>
                </div>
                <div className="cs-hero-slider-btn">
                  <Link to="/about" className="cs-primary-btn" style={{
                    padding: '16px 32px',
                    fontSize: '1.1rem',
                    borderRadius: '50px',
                    background: 'linear-gradient(135deg, #DC2626 0%, #EF4444 100%)',
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: '600',
                    boxShadow: '0 8px 32px rgba(220, 38, 38, 0.3)',
                    transition: 'all 0.3s ease'
                  }}>
                    <span>Read More</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
