import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap, useGSAP } from "@/lib/gsapConfig.JS";
import MenuItem from "./MenuItem";
import Logo from "@/components/Logo/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";

import navData from "@/jsonData/navData.json";

const MainHeader = ({ setIsSideBarOpen, ref }) => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const mobileNavRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const animateNav = contextSafe(() => {
        gsap.to(mobileNavRef.current, {
          // autoAlpha: isNavOpen ? 1 : 0,
          display: isNavOpen ? "block" : "none",
          duration: 0.3,
        });
      });
      animateNav();
    },
    { dependencies: [isNavOpen], scope: mobileNavRef }
  );

  return (
    <div className="cs_main_header">
      <div className="container-fluid">
        <div className="cs_main_header_in" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 20px',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.05)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {/* Main Header Left Area */}
          <div className="cs_main_header_left" style={{ flex: '0 0 auto' }}>
            <Logo />
          </div>

          {/* Main Header Middle Area */}
          <div className="cs-logi-header-middle" style={{ 
            flex: '1 1 auto',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <div className="cs_nav cs_medium">
              <ul
                className={`cs_nav_list ${
                  isNavOpen ? "cs_show-moblie-nav-list" : ""
                }`}
                ref={mobileNavRef}
                style={{
                  display: 'flex',
                  gap: '30px',
                  margin: 0,
                  padding: 0,
                  listStyle: 'none'
                }}
              >
                {navData.map((item, index) => (
                  <MenuItem item={item} key={index} />
                ))}
              </ul>
              <span
                onClick={() => setIsNavOpen((prev) => !prev)}
                id="navBar"
                className={`cs_munu_toggle ${
                  isNavOpen ? "cs_toggle_active" : ""
                }`}
              >
                <span></span>
              </span>
            </div>
          </div>

          {/* Main Header Right Area */}
          <div className="cs_main_header_right" style={{
            flex: '0 0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}>
            <div className="cs-header-additional-item" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}>
              <LanguageSwitcher />
            </div>
            <div
              className="cs_toolbox"
              ref={ref ? ref : null}
              onClick={(e) => {
                e.stopPropagation();
                setIsSideBarOpen((prev) => !prev);
              }}
              style={{
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
            >
              <span className="cs_icon_btn">
                <span className="cs_icon_btn_in">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
