import React from "react";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import PortalUserTypes from "@/components/Portal/PortalUserTypes";
import CtaSection from "@/components/CtaSection/CtaSection";

const JoinPortal = () => {
  return (
    <>
      <BreadCrumb title={"Join MISREXPO Portal"} />
      <PortalUserTypes />
      <CtaSection style={"style2"} />
    </>
  );
};

export default JoinPortal;

