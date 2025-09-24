import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSpring, animated } from '@react-spring/web';
import "./FloatingPortalButton.scss";

const FloatingPortalButton = () => {
  const { t } = useTranslation();

  const buttonAnimation = useSpring({
    from: { transform: 'scale(0)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    config: { tension: 300, friction: 20 },
    delay: 2000, // Appear after 2 seconds
  });

  const pulseAnimation = useSpring({
    from: { transform: 'scale(1)' },
    to: [
      { transform: 'scale(1.1)' },
      { transform: 'scale(1)' }
    ],
    config: { duration: 2000 },
    loop: true,
  });

  return (
    <animated.div style={buttonAnimation} className="floating-portal-button">
      <animated.div style={pulseAnimation}>
        <Link 
          to="/join-portal" 
          className="portal-btn"
          aria-label={t("portal.joinButton")}
        >
          <div className="portal-btn-content">
            <div className="portal-btn-icon">
              <i className="flaticon-up-right-arrow"></i>
            </div>
            <div className="portal-btn-text">
              <span className="main-text">{t("portal.joinButton")}</span>
              <span className="sub-text">{t("portal.getStarted")}</span>
            </div>
          </div>
          <div className="portal-btn-glow"></div>
        </Link>
      </animated.div>
    </animated.div>
  );
};

export default FloatingPortalButton;

