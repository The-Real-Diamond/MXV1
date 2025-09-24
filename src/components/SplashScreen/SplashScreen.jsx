import React, { useEffect, useRef } from 'react';
import { createTimeline, animate, stagger } from 'animejs';
import logo_new1 from "/assets/img/logo new1.png";
import './SplashScreen.scss';

const SplashScreen = ({ onComplete }) => {
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const brandLetters = textRef.current?.querySelectorAll('.brand-text .letter') || [];
    const arabicWords = textRef.current?.querySelectorAll('.tagline .word') || [];
    const initElements = [...Array.from(brandLetters), ...Array.from(arabicWords)];

    // Initial state via inline styles to preserve aspect ratio and avoid layout shift
    if (logoRef.current) {
      logoRef.current.style.opacity = '0';
      logoRef.current.style.transform = 'translateY(50px) scale(0.5)';
    }
    initElements.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px) scale(0.8)';
    });

    const tl = createTimeline({
      ease: 'outExpo',
      onComplete: () => {
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 800);
      },
    });

    // Logo entrance
    tl.add(logoRef.current, {
      opacity: [0, 1],
      scale: [0.5, 1.2, 1],
      y: [50, 0],
      duration: 1200,
      ease: 'outElastic',
    });

    // Brand text entrance with stagger
    tl.add(brandLetters, {
      opacity: [0, 1],
      y: [30, 0],
      scale: [0.8, 1],
      duration: 600,
      delay: stagger(100),
      ease: 'outBack',
    }, '-=600');

    // Brand-colored letter sweep
    tl.add(brandLetters, {
      color: ['#ef483c', '#e10f21'],
      duration: 400,
      delay: stagger(80),
    }, '-=400');

    // Arabic tagline words entrance (RTL order)
    tl.add(arabicWords, {
      opacity: [0, 1],
      y: [30, 0],
      scale: [0.95, 1],
      duration: 500,
      delay: stagger(80, { from: 'last' }),
      ease: 'outQuad',
    }, '-=200');

    // Subtle independent floating animation for the logo
    const floatAnim = logoRef.current
      ? animate(logoRef.current, {
          y: { from: -5, to: 5 },
          duration: 2000,
          ease: 'inOutSine',
          loop: true,
          alternate: true,
        })
      : null;

    // Fade out the whole container
    tl.add(containerRef.current, {
      opacity: [1, 0],
      scale: [1, 1.1],
      duration: 800,
      ease: 'inExpo',
    }, '+=1500');

    return () => {
      try { tl.revert && tl.revert(); } catch (e) {}
      try { floatAnim && (floatAnim.revert ? floatAnim.revert() : floatAnim.pause()); } catch (e) {}
    };
  }, [onComplete]);

  const splitLetters = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="letter" style={{ display: 'inline-block' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  // Split Arabic by words to preserve ligatures and correct shaping
  const splitArabicWords = (text) => {
    return text.trim().split(/\s+/).map((word, index) => (
      <span
        key={index}
        className="word"
        style={{ display: 'inline-block', marginInlineStart: index === 0 ? 0 : '0.45ch' }}
      >
        {word}
      </span>
    ));
  };

  return (
    <div className="splash-screen" ref={containerRef}>
      <div className="splash-content">
        <div className="logo-container" ref={logoRef}>
          <img
            src={logo_new1}
            alt="MisrExpo Logo"
            className="splash-logo"
          />
        </div>
        <div className="text-container" ref={textRef}>
          <h1 className="brand-text">
            {splitLetters('MisrExpo')}
          </h1>
          <p className="tagline">
            {splitArabicWords('بنصنع في مصر لينا وللغير')}
          </p>
        </div>
      </div>
      <div className="loading-indicator">
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;