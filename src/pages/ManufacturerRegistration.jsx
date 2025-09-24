import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import { useSpring, animated } from '@react-spring/web';
import "./RegistrationForms.scss";

const ManufacturerRegistration = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");
  
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    jobTitle: "",
    phoneNumber: "",
    email: "",
    nationality: "",
    
    // Company Information
    companyName: "",
    companyNameArabic: "",
    establishmentDate: "",
    legalStructure: "",
    commercialRegistrationNumber: "",
    commercialRegistrationExpiry: "",
    commercialRegistrationFile: null,
    
    // Tax Information
    taxCardNumber: "",
    taxCardIssueDate: "",
    taxCardExpiryDate: "",
    taxCardFile: null,
    
    // Industrial Registry
    industrialRegistryNumber: "",
    industrialRegistryIssueDate: "",
    industrialRegistryExpiryDate: "",
    industrialRegistryFile: null,
    
    // Export Registry
    exportRegistryNumber: "",
    exportRegistryIssueDate: "",
    exportRegistryExpiryDate: "",
    exportRegistryFile: null,
    
    // Company Address
    governorate: "",
    city: "",
    address: "",
    postalCode: "",
    
    // Products and Services
    primaryProducts: "",
    productCategories: [],
    annualProductionCapacity: "",
    targetMarkets: [],
    qualityCertifications: [],
    
    // Additional Information
    companyWebsite: "",
    socialMediaLinks: "",
    companyBrochure: null,
    productCatalog: null,
    facilitiesImages: [],
    
    // User Type
    userType: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const fadeAnimation = useSpring({
    opacity: 1,
    transform: 'translateY(0px)',
    from: { opacity: 0, transform: 'translateY(30px)' },
    config: { tension: 300, friction: 30 }
  });

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else if (type === 'checkbox') {
      const { checked } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: checked 
          ? [...(prev[name] || []), value]
          : (prev[name] || []).filter(item => item !== value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Manufacturer Registration Data:', formData);
    // Handle form submission
  };

  const renderPersonalInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-user"></i>
        {isArabic ? "البيانات الشخصية" : "Personal Information"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "الاسم بالكامل *" : "Full Name *"}</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="form-control"
              required
              dir={isArabic ? "rtl" : "ltr"}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "المسمى الوظيفي *" : "Job Title *"}</label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              className="form-control"
              required
              dir={isArabic ? "rtl" : "ltr"}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "رقم الهاتف المحمول *" : "Mobile Phone Number *"}</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "البريد الإلكتروني *" : "Email Address *"}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "الجنسية" : "Nationality"}</label>
            <select
              name="nationality"
              value={formData.nationality}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="">{isArabic ? "اختر الجنسية" : "Select Nationality"}</option>
              <option value="egyptian">{isArabic ? "مصري" : "Egyptian"}</option>
              <option value="other">{isArabic ? "أخرى" : "Other"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "صفة المستخدم *" : "User Type *"}</label>
            <select
              name="userType"
              value={formData.userType}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر صفة المستخدم" : "Select User Type"}</option>
              <option value="owner">{isArabic ? "مالك" : "Owner"}</option>
              <option value="manager">{isArabic ? "مدير" : "Manager"}</option>
              <option value="representative">{isArabic ? "ممثل" : "Representative"}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompanyInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-factory"></i>
        {isArabic ? "بيانات الشركة" : "Company Information"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "اسم الشركة *" : "Company Name *"}</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "اسم الشركة بالعربية" : "Company Name (Arabic)"}</label>
            <input
              type="text"
              name="companyNameArabic"
              value={formData.companyNameArabic}
              onChange={handleInputChange}
              className="form-control"
              dir="rtl"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ التأسيس *" : "Establishment Date *"}</label>
            <input
              type="date"
              name="establishmentDate"
              value={formData.establishmentDate}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "الكيان القانوني *" : "Legal Structure *"}</label>
            <select
              name="legalStructure"
              value={formData.legalStructure}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر الكيان القانوني" : "Select Legal Structure"}</option>
              <option value="sole_proprietorship">{isArabic ? "مؤسسة فردية" : "Sole Proprietorship"}</option>
              <option value="partnership">{isArabic ? "شراكة" : "Partnership"}</option>
              <option value="llc">{isArabic ? "شركة ذات مسؤولية محدودة" : "Limited Liability Company"}</option>
              <option value="corporation">{isArabic ? "شركة مساهمة" : "Corporation"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "الموقع الإلكتروني للشركة" : "Company Website"}</label>
            <input
              type="url"
              name="companyWebsite"
              value={formData.companyWebsite}
              onChange={handleInputChange}
              className="form-control"
              placeholder="https://"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderLegalDocuments = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-document"></i>
        {isArabic ? "الوثائق القانونية" : "Legal Documents"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "رقم السجل التجاري *" : "Commercial Registration Number *"}</label>
            <input
              type="text"
              name="commercialRegistrationNumber"
              value={formData.commercialRegistrationNumber}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "تاريخ انتهاء السجل التجاري *" : "Commercial Registration Expiry *"}</label>
            <input
              type="date"
              name="commercialRegistrationExpiry"
              value={formData.commercialRegistrationExpiry}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "صورة السجل التجاري *" : "Commercial Registration Copy *"}</label>
            <input
              type="file"
              name="commercialRegistrationFile"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
              required
            />
            <small className="form-text text-muted">
              {isArabic ? "يُرجى رفع صورة واضحة للسجل التجاري (PDF أو صورة)" : "Please upload a clear copy (PDF or image)"}
            </small>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "الرقم الضريبي" : "Tax Card Number"}</label>
            <input
              type="text"
              name="taxCardNumber"
              value={formData.taxCardNumber}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ إصدار البطاقة الضريبية" : "Tax Card Issue Date"}</label>
            <input
              type="date"
              name="taxCardIssueDate"
              value={formData.taxCardIssueDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ انتهاء البطاقة الضريبية" : "Tax Card Expiry Date"}</label>
            <input
              type="date"
              name="taxCardExpiryDate"
              value={formData.taxCardExpiryDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "صورة البطاقة الضريبية" : "Tax Card Copy"}</label>
            <input
              type="file"
              name="taxCardFile"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderIndustrialRegistry = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-industry"></i>
        {isArabic ? "بيانات السجل الصناعي" : "Industrial Registry Information"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "رقم السجل الصناعي" : "Industrial Registry Number"}</label>
            <input
              type="text"
              name="industrialRegistryNumber"
              value={formData.industrialRegistryNumber}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ إصدار السجل الصناعي" : "Industrial Registry Issue Date"}</label>
            <input
              type="date"
              name="industrialRegistryIssueDate"
              value={formData.industrialRegistryIssueDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ انتهاء السجل الصناعي" : "Industrial Registry Expiry Date"}</label>
            <input
              type="date"
              name="industrialRegistryExpiryDate"
              value={formData.industrialRegistryExpiryDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "صورة السجل الصناعي" : "Industrial Registry Copy"}</label>
            <input
              type="file"
              name="industrialRegistryFile"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "رقم سجل المصدرين" : "Export Registry Number"}</label>
            <input
              type="text"
              name="exportRegistryNumber"
              value={formData.exportRegistryNumber}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ إصدار سجل المصدرين" : "Export Registry Issue Date"}</label>
            <input
              type="date"
              name="exportRegistryIssueDate"
              value={formData.exportRegistryIssueDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "تاريخ انتهاء سجل المصدرين" : "Export Registry Expiry Date"}</label>
            <input
              type="date"
              name="exportRegistryExpiryDate"
              value={formData.exportRegistryExpiryDate}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "صورة سجل المصدرين" : "Export Registry Copy"}</label>
            <input
              type="file"
              name="exportRegistryFile"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderAddressInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-location"></i>
        {isArabic ? "عنوان الشركة" : "Company Address"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "المحافظة *" : "Governorate *"}</label>
            <select
              name="governorate"
              value={formData.governorate}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر المحافظة" : "Select Governorate"}</option>
              <option value="cairo">{isArabic ? "القاهرة" : "Cairo"}</option>
              <option value="alexandria">{isArabic ? "الإسكندرية" : "Alexandria"}</option>
              <option value="giza">{isArabic ? "الجيزة" : "Giza"}</option>
              {/* Add more governorates */}
            </select>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "المدينة *" : "City *"}</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className="form-control"
              required
              dir={isArabic ? "rtl" : "ltr"}
            />
          </div>
        </div>
        
        <div className="col-md-8">
          <div className="form-group">
            <label>{isArabic ? "العنوان التفصيلي *" : "Detailed Address *"}</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              required
              dir={isArabic ? "rtl" : "ltr"}
              placeholder={isArabic ? "اكتب العنوان كاملاً..." : "Enter full address..."}
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "الرمز البريدي" : "Postal Code"}</label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductsInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-package"></i>
        {isArabic ? "المنتجات والخدمات" : "Products and Services"}
      </h3>
      
      <div className="row g-3">
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المنتجات الأساسية *" : "Primary Products *"}</label>
            <textarea
              name="primaryProducts"
              value={formData.primaryProducts}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              required
              dir={isArabic ? "rtl" : "ltr"}
              placeholder={isArabic ? "صف منتجاتك الأساسية..." : "Describe your primary products..."}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "القدرة الإنتاجية السنوية" : "Annual Production Capacity"}</label>
            <input
              type="text"
              name="annualProductionCapacity"
              value={formData.annualProductionCapacity}
              onChange={handleInputChange}
              className="form-control"
              placeholder={isArabic ? "مثال: 1000 طن سنوياً" : "e.g., 1000 tons annually"}
              dir={isArabic ? "rtl" : "ltr"}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "روابط وسائل التواصل الاجتماعي" : "Social Media Links"}</label>
            <textarea
              name="socialMediaLinks"
              value={formData.socialMediaLinks}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "Facebook, LinkedIn, Instagram..." : "Facebook, LinkedIn, Instagram..."}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "كتالوج المنتجات" : "Product Catalog"}</label>
            <input
              type="file"
              name="productCatalog"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "بروشور الشركة" : "Company Brochure"}</label>
            <input
              type="file"
              name="companyBrochure"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderPersonalInfo();
      case 2:
        return renderCompanyInfo();
      case 3:
        return renderLegalDocuments();
      case 4:
        return renderIndustrialRegistry();
      case 5:
        return renderAddressInfo();
      case 6:
        return renderProductsInfo();
      default:
        return renderPersonalInfo();
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: isArabic ? "البيانات الشخصية" : "Personal Information",
      2: isArabic ? "بيانات الشركة" : "Company Information", 
      3: isArabic ? "الوثائق القانونية" : "Legal Documents",
      4: isArabic ? "السجل الصناعي" : "Industrial Registry",
      5: isArabic ? "عنوان الشركة" : "Company Address",
      6: isArabic ? "المنتجات والخدمات" : "Products & Services"
    };
    return titles[currentStep];
  };

  return (
    <>
      <BreadCrumb title={isArabic ? "تسجيل مصنع" : "Manufacturer Registration"} />
      
      <section className="registration-form-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <animated.div style={fadeAnimation}>
            {/* Progress Steps */}
            <div className="progress-steps" style={{ marginBottom: '40px' }}>
              <div className="steps-container">
                {Array.from({ length: totalSteps }, (_, index) => (
                  <div 
                    key={index + 1}
                    className={`step ${currentStep >= index + 1 ? 'active' : ''} ${currentStep === index + 1 ? 'current' : ''}`}
                  >
                    <div className="step-number">{index + 1}</div>
                    <div className="step-line"></div>
                  </div>
                ))}
              </div>
              <div className="step-title">
                <h2>{getStepTitle()}</h2>
                <p>{isArabic ? `الخطوة ${currentStep} من ${totalSteps}` : `Step ${currentStep} of ${totalSteps}`}</p>
              </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="manufacturer-form">
              <div className="form-card">
                {renderStepContent()}
                
                {/* Navigation Buttons */}
                <div className="form-navigation">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="btn btn-secondary"
                    >
                      <i className="flaticon-left-arrow"></i>
                      {isArabic ? "السابق" : "Previous"}
                    </button>
                  )}
                  
                  <div className="nav-spacer"></div>
                  
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="btn btn-primary"
                    >
                      {isArabic ? "التالي" : "Next"}
                      <i className="flaticon-right-arrow"></i>
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn btn-success"
                    >
                      {isArabic ? "تسجيل" : "Submit Registration"}
                      <i className="flaticon-verified"></i>
                    </button>
                  )}
                </div>
              </div>
            </form>
          </animated.div>
        </div>
      </section>
    </>
  );
};

export default ManufacturerRegistration;
