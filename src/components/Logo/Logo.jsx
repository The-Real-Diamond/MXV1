import React from "react";
import { Link, useLocation } from "react-router-dom";

import logo_new from "/assets/img/logo new.png";
import logo_new1 from "/assets/img/logo new1.png";

const Logo = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const headerStyle = queryParams.get("h");

  // Use logo new.png for home page (/ocean-cargo?h=style3), otherwise use logo new1.png
  const logoSrc = location.pathname === "/ocean-cargo" && headerStyle === "style3"
    ? logo_new
    : logo_new1;
  return (
    <div className="cs-logi-header-logo">
      <Link className="cs_site_branding" to="/">
        <img
          src={logoSrc}
          alt="MisrExpo Logo"
          style={{
            height: 'auto',
            maxHeight: '100px',
            width: 'auto',
            objectFit: 'contain'
          }}
        />
      </Link>
    </div>
  );
};

export default Logo;
