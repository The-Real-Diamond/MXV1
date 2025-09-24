import React from "react";
import { Link, useLocation } from "react-router-dom";

import logoNew from "/assets/img/logo new.png";
import logoNew1 from "/assets/img/logo new1.png";

const CopyArea = ({ logoAlt, brandText, copyrightText, companyName }) => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const headerStyle = queryParams.get("h");

  // Use logo new.png for home page (/ocean-cargo?h=style3), otherwise use logo new1.png
  const logoSrc = location.pathname === "/ocean-cargo" && headerStyle === "style3"
    ? logoNew
    : logoNew1;
  return (
    <div className="cs-logi-copy-area">
      <div className="cs-footer-copy-branding">
        <Link to="/">
          <img
            src={logoSrc}
            alt={logoAlt}
            style={{ height: 'auto', maxHeight: '100px', width: 'auto', objectFit: 'contain' }}
          />
        </Link>
        <span>{brandText}</span>
      </div>
      <div className="cs-footer-copy-text">
        <p>
          ©2025 <Link to="#">{companyName}</Link>. {copyrightText}
        </p>
      </div>
    </div>
  );
};

export default CopyArea;
