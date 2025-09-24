import React from "react";
import MovingText from "./MovingText";
import { useTranslation } from "react-i18next";
const MovingTextSection = ({ style }) => {
  const { t } = useTranslation();
  const sectors = t("sectors.items", { returnObjects: true });
  const movingTextData = sectors.map(sector => ({ text: sector }));
  
  return (
    <div>
      <div className="cs-section-height"></div>
      <div className="cs-text-moving-wrap">
        <div className="cs_text-moving_in">
          <div className="cs_text-moving">
            {movingTextData.map((item, index) => (
              <MovingText style={style} key={index} text={item.text} />
            ))}
          </div>{" "}
          <div className="cs_text-moving">
            {movingTextData.map((item, index) => (
              <MovingText style={style} key={index + sectors.length} text={item.text} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovingTextSection;
