import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import { useSpring, animated } from '@react-spring/web';
import "./RegistrationForms.scss";

const ImporterRegistration = () => {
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
    companyType: "",
    establishmentYear: "",
    companySize: "",
    website: "",
    
    // Import Business Information
    importCategories: [],
    primaryProducts: "",
    sourceCountries: [],
    destinationMarkets: [],
    annualImportVolume: "",
    importExperience: "",
    
    // Trade Information
    tradeLicenseNumber: "",
    tradeLicenseExpiry: "",
    customsCode: "",
    preferredPaymentTerms: [],
    shippingPreferences: [],
    
    // Address Information
    country: "",
    city: "",
    address: "",
    postalCode: "",
    warehouseLocations: "",
    
    // Documents & Portfolio
    companyProfile: null,
    tradeLicense: null,
    importLicenses: null,
    financialStatements: null,
    referenceLetter: null,
    existingSuppliers: "",
    targetProducts: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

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
    console.log('Importer Registration Data:', formData);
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
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "رقم الهاتف *" : "Phone Number *"}</label>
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
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "خبرة الاستيراد *" : "Import Experience *"}</label>
            <select
              name="importExperience"
              value={formData.importExperience}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر مستوى الخبرة" : "Select Experience Level"}</option>
              <option value="new">{isArabic ? "جديد في الاستيراد" : "New to Importing"}</option>
              <option value="1-3">{isArabic ? "1-3 سنوات" : "1-3 years"}</option>
              <option value="4-7">{isArabic ? "4-7 سنوات" : "4-7 years"}</option>
              <option value="8-15">{isArabic ? "8-15 سنة" : "8-15 years"}</option>
              <option value="15+">{isArabic ? "أكثر من 15 سنة" : "15+ years"}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompanyInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-import"></i>
        {isArabic ? "معلومات الشركة" : "Company Information"}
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
            <label>{isArabic ? "نوع الشركة *" : "Company Type *"}</label>
            <select
              name="companyType"
              value={formData.companyType}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر نوع الشركة" : "Select Company Type"}</option>
              <option value="importer">{isArabic ? "شركة استيراد" : "Import Company"}</option>
              <option value="distributor">{isArabic ? "شركة توزيع" : "Distribution Company"}</option>
              <option value="wholesaler">{isArabic ? "تاجر جملة" : "Wholesaler"}</option>
              <option value="retailer">{isArabic ? "تاجر تجزئة" : "Retailer"}</option>
              <option value="trading">{isArabic ? "شركة تجارية" : "Trading Company"}</option>
              <option value="manufacturer_importer">{isArabic ? "مصنع ومستورد" : "Manufacturer & Importer"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "سنة التأسيس" : "Establishment Year"}</label>
            <input
              type="number"
              name="establishmentYear"
              value={formData.establishmentYear}
              onChange={handleInputChange}
              className="form-control"
              min="1900"
              max="2024"
            />
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "حجم الشركة" : "Company Size"}</label>
            <select
              name="companySize"
              value={formData.companySize}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="">{isArabic ? "اختر حجم الشركة" : "Select Company Size"}</option>
              <option value="small">{isArabic ? "صغيرة (1-20 موظف)" : "Small (1-20 employees)"}</option>
              <option value="medium">{isArabic ? "متوسطة (21-100 موظف)" : "Medium (21-100 employees)"}</option>
              <option value="large">{isArabic ? "كبيرة (100+ موظف)" : "Large (100+ employees)"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="form-group">
            <label>{isArabic ? "الموقع الإلكتروني" : "Website"}</label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              className="form-control"
              placeholder="https://"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "رقم الترخيص التجاري *" : "Trade License Number *"}</label>
            <input
              type="text"
              name="tradeLicenseNumber"
              value={formData.tradeLicenseNumber}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "تاريخ انتهاء الترخيص *" : "Trade License Expiry *"}</label>
            <input
              type="date"
              name="tradeLicenseExpiry"
              value={formData.tradeLicenseExpiry}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "رمز الجمارك" : "Customs Code"}</label>
            <input
              type="text"
              name="customsCode"
              value={formData.customsCode}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "حجم الاستيراد السنوي" : "Annual Import Volume"}</label>
            <select
              name="annualImportVolume"
              value={formData.annualImportVolume}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="">{isArabic ? "اختر حجم الاستيراد" : "Select Import Volume"}</option>
              <option value="under_500k">{isArabic ? "أقل من 500 ألف دولار" : "Under $500K"}</option>
              <option value="500k_1m">{isArabic ? "500 ألف - 1 مليون دولار" : "$500K - $1M"}</option>
              <option value="1m_5m">{isArabic ? "1-5 مليون دولار" : "$1M - $5M"}</option>
              <option value="5m_10m">{isArabic ? "5-10 مليون دولار" : "$5M - $10M"}</option>
              <option value="over_10m">{isArabic ? "أكثر من 10 مليون دولار" : "Over $10M"}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderImportDetails = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-package"></i>
        {isArabic ? "تفاصيل الاستيراد" : "Import Details"}
      </h3>
      
      <div className="row g-3">
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "فئات المنتجات المستوردة *" : "Import Product Categories *"}</label>
            <div className="checkbox-group">
              {[
                { value: "construction", label: isArabic ? "مواد البناء" : "Construction Materials" },
                { value: "chemicals", label: isArabic ? "المواد الكيميائية" : "Chemicals" },
                { value: "textiles", label: isArabic ? "المنسوجات والملابس" : "Textiles & Apparel" },
                { value: "food", label: isArabic ? "المواد الغذائية" : "Food Products" },
                { value: "electronics", label: isArabic ? "الإلكترونيات" : "Electronics" },
                { value: "machinery", label: isArabic ? "الآلات والمعدات" : "Machinery & Equipment" },
                { value: "automotive", label: isArabic ? "قطع غيار السيارات" : "Automotive Parts" },
                { value: "plastics", label: isArabic ? "البلاستيك والمطاط" : "Plastics & Rubber" }
              ].map(category => (
                <div key={category.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={category.value}
                    name="importCategories"
                    value={category.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={category.value}>{category.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المنتجات الأساسية المطلوبة *" : "Primary Products Required *"}</label>
            <textarea
              name="primaryProducts"
              value={formData.primaryProducts}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              required
              placeholder={isArabic ? "اوصف المنتجات التي تحتاج لاستيرادها..." : "Describe the products you need to import..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "البلدان المصدرة المفضلة" : "Preferred Source Countries"}</label>
            <div className="checkbox-group">
              {[
                { value: "egypt", label: isArabic ? "مصر" : "Egypt" },
                { value: "china", label: isArabic ? "الصين" : "China" },
                { value: "india", label: isArabic ? "الهند" : "India" },
                { value: "turkey", label: isArabic ? "تركيا" : "Turkey" },
                { value: "germany", label: isArabic ? "ألمانيا" : "Germany" },
                { value: "italy", label: isArabic ? "إيطاليا" : "Italy" },
                { value: "usa", label: isArabic ? "الولايات المتحدة" : "USA" },
                { value: "uae", label: isArabic ? "الإمارات العربية المتحدة" : "UAE" }
              ].map(country => (
                <div key={country.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={country.value}
                    name="sourceCountries"
                    value={country.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={country.value}>{country.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الأسواق المستهدفة" : "Target Markets"}</label>
            <div className="checkbox-group">
              {[
                { value: "local", label: isArabic ? "السوق المحلي" : "Local Market" },
                { value: "regional", label: isArabic ? "السوق الإقليمي" : "Regional Market" },
                { value: "gcc", label: isArabic ? "دول الخليج" : "GCC Countries" },
                { value: "africa", label: isArabic ? "إفريقيا" : "Africa" },
                { value: "europe", label: isArabic ? "أوروبا" : "Europe" },
                { value: "online", label: isArabic ? "التجارة الإلكترونية" : "E-commerce" }
              ].map(market => (
                <div key={market.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={market.value}
                    name="destinationMarkets"
                    value={market.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={market.value}>{market.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "شروط الدفع المفضلة" : "Preferred Payment Terms"}</label>
            <div className="checkbox-group">
              {[
                { value: "lc", label: isArabic ? "اعتماد مستندي (LC)" : "Letter of Credit (LC)" },
                { value: "tt", label: isArabic ? "تحويل برقي (TT)" : "Telegraphic Transfer (TT)" },
                { value: "dp", label: isArabic ? "الدفع مقابل المستندات" : "Documents against Payment" },
                { value: "advance", label: isArabic ? "دفع مقدم" : "Advance Payment" },
                { value: "credit_terms", label: isArabic ? "شروط ائتمانية" : "Credit Terms" }
              ].map(term => (
                <div key={term.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={term.value}
                    name="preferredPaymentTerms"
                    value={term.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={term.value}>{term.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "تفضيلات الشحن" : "Shipping Preferences"}</label>
            <div className="checkbox-group">
              {[
                { value: "sea", label: isArabic ? "شحن بحري" : "Sea Freight" },
                { value: "air", label: isArabic ? "شحن جوي" : "Air Freight" },
                { value: "land", label: isArabic ? "شحن بري" : "Land Transport" },
                { value: "express", label: isArabic ? "الشحن السريع" : "Express Delivery" },
                { value: "door_to_door", label: isArabic ? "من الباب للباب" : "Door to Door" }
              ].map(shipping => (
                <div key={shipping.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={shipping.value}
                    name="shippingPreferences"
                    value={shipping.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={shipping.value}>{shipping.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContactAndDocuments = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-location"></i>
        {isArabic ? "معلومات الاتصال والوثائق" : "Contact Information & Documents"}
      </h3>
      
      <div className="row g-3">
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "الدولة *" : "Country *"}</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              className="form-control"
              required
            />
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
            />
          </div>
        </div>
        
        <div className="col-md-8">
          <div className="form-group">
            <label>{isArabic ? "العنوان التفصيلي" : "Detailed Address"}</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="form-control"
              rows="2"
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
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "مواقع المستودعات" : "Warehouse Locations"}</label>
            <textarea
              name="warehouseLocations"
              value={formData.warehouseLocations}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر مواقع المستودعات وسعاتها..." : "List warehouse locations and capacities..."}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "ملف تعريف الشركة" : "Company Profile"}</label>
            <input
              type="file"
              name="companyProfile"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "صورة الترخيص التجاري *" : "Trade License Copy *"}</label>
            <input
              type="file"
              name="tradeLicense"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
              required
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "تراخيص الاستيراد" : "Import Licenses"}</label>
            <input
              type="file"
              name="importLicenses"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "البيانات المالية" : "Financial Statements"}</label>
            <input
              type="file"
              name="financialStatements"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "خطاب مرجعي" : "Reference Letter"}</label>
            <input
              type="file"
              name="referenceLetter"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الموردون الحاليون" : "Existing Suppliers"}</label>
            <textarea
              name="existingSuppliers"
              value={formData.existingSuppliers}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر أسماء الموردين الحاليين ومعلومات الاتصال..." : "List current suppliers and contact information..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المنتجات المستهدفة للاستيراد" : "Target Products for Import"}</label>
            <textarea
              name="targetProducts"
              value={formData.targetProducts}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر المنتجات التي تخطط لاستيرادها في المستقبل..." : "Describe products you plan to import in the future..."}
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
        return renderImportDetails();
      case 4:
        return renderContactAndDocuments();
      default:
        return renderPersonalInfo();
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: isArabic ? "البيانات الشخصية" : "Personal Information",
      2: isArabic ? "معلومات الشركة" : "Company Information",
      3: isArabic ? "تفاصيل الاستيراد" : "Import Details",
      4: isArabic ? "الاتصال والوثائق" : "Contact & Documents"
    };
    return titles[currentStep];
  };

  return (
    <>
      <BreadCrumb title={isArabic ? "تسجيل مستورد" : "Importer Registration"} />
      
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
            <form onSubmit={handleSubmit} className="importer-form">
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

export default ImporterRegistration;
