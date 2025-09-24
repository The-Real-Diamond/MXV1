import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import AOS from 'aos';
import Main from "@/layout/Main";
import About from "@/pages/About";
import Services from "@/pages/Services";
import ServiceDetails from "@/pages/ServiceDetails";
import Team from "@/pages/Team";
import Blog from "@/pages/Blog";
import BlogStandard from "@/pages/BlogStandard";
import BlogDetails from "@/pages/BlogDetails";
import BlogDetailsTwo from "@/pages/BlogDetailsTwo";
import ContactUs from "@/pages/ContactUs";
import CaseStudy from "@/pages/CaseStudy";
import CaseStudyDetails from "@/pages/CaseStudyDetails";
import FAQ from "@/pages/FAQ";
import Pricing from "@/pages/Pricing";
import ErrorPage from "@/pages/ErrorPage";
import OceanCargo from "@/pages/OceanCargo";
import JoinPortal from "@/pages/JoinPortal";
import ManufacturerRegistration from "@/pages/ManufacturerRegistration";
import BuyerRegistration from "@/pages/BuyerRegistration";
import ServiceProviderRegistration from "@/pages/ServiceProviderRegistration";
import ImporterRegistration from "@/pages/ImporterRegistration";
import { Navigate } from "react-router-dom";
import OrderTracking from "@/pages/OrderTracking";
import SplashScreen from "@/components/SplashScreen/SplashScreen";
import useSplashScreen from "@/hooks/useSplashScreen";

function App() {
  const { showSplash, hideSplash } = useSplashScreen(4000);

  // Initialize AOS after component mounts
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      offset: 100,
      delay: 0,
    });
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={hideSplash} />;
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Main />}>
          <Route index element={<Navigate to="/ocean-cargo?h=style3" replace />} />
          <Route path="/ocean-cargo" element={<OceanCargo />} />
          <Route path="/join-portal" element={<JoinPortal />} />
          <Route path="/manufacturer-registration" element={<ManufacturerRegistration />} />
          <Route path="/buyer-registration" element={<BuyerRegistration />} />
          <Route path="/service-provider-registration" element={<ServiceProviderRegistration />} />
          <Route path="/importer-registration" element={<ImporterRegistration />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route
            path="service-details/:servicesId"
            element={<ServiceDetails />}
          />
          <Route path="team" element={<Team />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog-standard" element={<BlogStandard />} />
          <Route path="blog-details/:blogId" element={<BlogDetails />} />
          <Route
            path="blog-details-nosidebar/:blogId"
            element={<BlogDetailsTwo />}
          />
          <Route path="case-study" element={<CaseStudy />} />
          <Route
            path="case-study-details/:caseItemId"
            element={<CaseStudyDetails />}
          />
          <Route path="pricing" element={<Pricing />} />
          <Route path="order-tracking" element={<OrderTracking />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact-us" element={<ContactUs />} />
          <Route path="error-page" element={<ErrorPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>

    </>
  );
}

export default App;
