import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig.JS";
import { useTranslation } from "react-i18next";

const Counter = ({ style }) => {
  const { t, i18n } = useTranslation();
  const stats = t("stats.items", { returnObjects: true });
  const isArabic = i18n.language?.startsWith("ar");
  
  const container = useRef(null);
  const countNumbersRef = useRef([]);
  const countIdRef = useRef([]);

  useGSAP(
    () => {
      countIdRef.current.forEach((num, index) => {
        const targetValue = parseInt(num.getAttribute("data-target"), 10);
        gsap.fromTo(
          num,
          {
            innerText: 0,
          },
          {
            innerText: targetValue,
            duration: 3,
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: num,
              start: "top center+=200",
              markers: false,
            },
            onUpdate: function () {
              num.innerText = Math.floor(num.innerText);
            },
          }
        );
      });

      gsap.from(countNumbersRef.current, {
        scrollTrigger: {
          trigger: countNumbersRef.current,
          start: "top center+=200",
          markers: false,
        },
        duration: 0.5,
        scale: 0.5,
        opacity: 0,
        stagger: 0.1,
        ease: "elastic",
        force3D: true,
      });
    },
    { scope: container }
  );

  return (
    <section ref={container}>
      <div className="cs-section-height-half"></div>
      {style !== "style2" && <div className="cs-container-border"></div>}

      <div className="cs-section-height-half"></div>
      <div className="cs-counter-wrap" ref={countNumbersRef}>
        <div className="container">
          <div className="row">
            {stats.map((stat, index) => (
              <div className="col-lg-3 col-md-6" key={index} data-aos="zoom-in" data-aos-delay={index * 150}>
                <div className="cs-counter-item">
                  <div className="cs-count-text">
                    <span
                      ref={(el) => (countIdRef.current[index] = el)}
                      className="amin_auto_count cs-text-style-h2"
                      data-target={stat.value}
                    >
                      0
                    </span>
                    <span className="cs-text-style-h2">{stat.suffix}</span>
                  </div>
                  <div className="cs-counter-title">
                    <p style={{ textAlign: isArabic ? 'right' : 'left' }}>{stat.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Counter;
