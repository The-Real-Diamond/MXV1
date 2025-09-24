import anime from 'animejs';

// Animation utilities using anime.js
export const animationUtils = {
  // Fade in animations
  fadeInUp: (element, delay = 0) => {
    return anime({
      targets: element,
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      delay,
      easing: 'easeOutCubic'
    });
  },

  fadeInDown: (element, delay = 0) => {
    return anime({
      targets: element,
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 800,
      delay,
      easing: 'easeOutCubic'
    });
  },

  fadeInLeft: (element, delay = 0) => {
    return anime({
      targets: element,
      translateX: [-50, 0],
      opacity: [0, 1],
      duration: 800,
      delay,
      easing: 'easeOutCubic'
    });
  },

  fadeInRight: (element, delay = 0) => {
    return anime({
      targets: element,
      translateX: [50, 0],
      opacity: [0, 1],
      duration: 800,
      delay,
      easing: 'easeOutCubic'
    });
  },

  // Scale animations
  scaleIn: (element, delay = 0) => {
    return anime({
      targets: element,
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 600,
      delay,
      easing: 'easeOutBack'
    });
  },

  // Stagger animations
  staggerFadeInUp: (elements, baseDelay = 0) => {
    return anime({
      targets: elements,
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 600,
      delay: (el, i) => baseDelay + (i * 100),
      easing: 'easeOutCubic'
    });
  },

  // Counter animation
  animateCounter: (element, endValue, duration = 2000) => {
    const obj = { value: 0 };
    return anime({
      targets: obj,
      value: endValue,
      duration,
      easing: 'easeOutCubic',
      update: () => {
        element.textContent = Math.floor(obj.value);
      }
    });
  },

  // Hover animations
  hoverLift: (element) => {
    element.addEventListener('mouseenter', () => {
      anime({
        targets: element,
        translateY: -8,
        scale: 1.02,
        duration: 300,
        easing: 'easeOutCubic'
      });
    });

    element.addEventListener('mouseleave', () => {
      anime({
        targets: element,
        translateY: 0,
        scale: 1,
        duration: 300,
        easing: 'easeOutCubic'
      });
    });
  },

  // Button click effect
  buttonClick: (element) => {
    return anime({
      targets: element,
      scale: [1, 0.95, 1],
      duration: 200,
      easing: 'easeOutCubic'
    });
  },

  // Loading animation
  loadingPulse: (element) => {
    return anime({
      targets: element,
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      duration: 1500,
      loop: true,
      easing: 'easeInOutSine'
    });
  },

  // Text reveal animation
  textReveal: (element, delay = 0) => {
    const chars = element.textContent.split('');
    element.innerHTML = chars.map(char => `<span style="opacity: 0; transform: translateY(20px);">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
    
    return anime({
      targets: element.querySelectorAll('span'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 50,
      delay: (el, i) => delay + (i * 30),
      easing: 'easeOutCubic'
    });
  },

  // Intersection Observer for scroll animations
  observeElements: (elements, animationFunction, options = {}) => {
    const defaultOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animationFunction(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, defaultOptions);

    elements.forEach(element => {
      observer.observe(element);
    });

    return observer;
  },

  // Hero text animation
  heroTextAnimation: (element) => {
    const timeline = anime.timeline({
      easing: 'easeOutCubic'
    });

    timeline
      .add({
        targets: element,
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 800
      })
      .add({
        targets: element.querySelectorAll('.hero-word'),
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100)
      }, '-=400');

    return timeline;
  },

  // Card hover animation
  cardHover: (card) => {
    const icon = card.querySelector('.card-icon');
    const content = card.querySelector('.card-content');

    card.addEventListener('mouseenter', () => {
      anime({
        targets: card,
        translateY: -12,
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        duration: 300,
        easing: 'easeOutCubic'
      });

      if (icon) {
        anime({
          targets: icon,
          scale: 1.1,
          rotate: '5deg',
          duration: 300,
          easing: 'easeOutCubic'
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      anime({
        targets: card,
        translateY: 0,
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        duration: 300,
        easing: 'easeOutCubic'
      });

      if (icon) {
        anime({
          targets: icon,
          scale: 1,
          rotate: '0deg',
          duration: 300,
          easing: 'easeOutCubic'
        });
      }
    });
  }
};

// Utility function to add animation classes
export const addAnimationClass = (element, className, delay = 0) => {
  setTimeout(() => {
    element.classList.add(className);
  }, delay);
};

// Initialize scroll animations
export const initScrollAnimations = () => {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  animationUtils.observeElements(animatedElements, (element) => {
    const animationType = element.dataset.animation || 'fadeInUp';
    const delay = parseInt(element.dataset.delay) || 0;
    
    switch (animationType) {
      case 'fadeInUp':
        animationUtils.fadeInUp(element, delay);
        break;
      case 'fadeInDown':
        animationUtils.fadeInDown(element, delay);
        break;
      case 'fadeInLeft':
        animationUtils.fadeInLeft(element, delay);
        break;
      case 'fadeInRight':
        animationUtils.fadeInRight(element, delay);
        break;
      case 'scaleIn':
        animationUtils.scaleIn(element, delay);
        break;
      default:
        animationUtils.fadeInUp(element, delay);
    }
  });
};
