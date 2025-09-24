import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import { useSpring, animated } from '@react-spring/web';
import "./RegistrationForms.scss";

const BuyerRegistration = () => {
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
    
    // Business Information
    businessSectors: [],
    annualPurchaseVolume: "",
    preferredSupplierRegions: [],
    qualityRequirements: "",
    
    // Procurement Needs
    primaryProducts: "",
    productCategories: [],
    budgetRange: "",
    purchaseFrequency: "",
    
    // Address Information
    country: "",
    city: "",
    address: "",
    postalCode: "",
    
    // Additional Information
    companyProfile: null,
    businessLicense: null,
    previousSuppliers: "",
    references: ""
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
    console.log('Buyer Registration Data:', formData);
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
      </div>
    </div>
  );

  const renderCompanyInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-office-building"></i>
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
              <option value="manufacturer">{isArabic ? "شركة تصنيع" : "Manufacturing Company"}</option>
              <option value="distributor">{isArabic ? "شركة توزيع" : "Distribution Company"}</option>
              <option value="retailer">{isArabic ? "شركة تجارة تجزئة" : "Retail Company"}</option>
              <option value="wholesaler">{isArabic ? "شركة تجارة جملة" : "Wholesale Company"}</option>
              <option value="government">{isArabic ? "جهة حكومية" : "Government Entity"}</option>
              <option value="ngo">{isArabic ? "منظمة غير ربحية" : "NGO"}</option>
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
              <option value="small">{isArabic ? "صغيرة (1-50 موظف)" : "Small (1-50 employees)"}</option>
              <option value="medium">{isArabic ? "متوسطة (51-250 موظف)" : "Medium (51-250 employees)"}</option>
              <option value="large">{isArabic ? "كبيرة (250+ موظف)" : "Large (250+ employees)"}</option>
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
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "القطاعات التجارية *" : "Business Sectors *"}</label>
            <div className="checkbox-group">
              {[
                { value: "construction", label: isArabic ? "مواد البناء" : "Construction Materials" },
                { value: "chemicals", label: isArabic ? "الكيماويات" : "Chemicals" },
                { value: "textiles", label: isArabic ? "المنسوجات" : "Textiles" },
                { value: "food", label: isArabic ? "الأغذية" : "Food & Beverage" },
                { value: "electronics", label: isArabic ? "الإلكترونيات" : "Electronics" },
                { value: "machinery", label: isArabic ? "الآلات" : "Machinery" }
              ].map(sector => (
                <div key={sector.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={sector.value}
                    name="businessSectors"
                    value={sector.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={sector.value}>{sector.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProcurementInfo = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-shopping-cart"></i>
        {isArabic ? "احتياجات الشراء" : "Procurement Needs"}
      </h3>
      
      <div className="row g-3">
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المنتجات المطلوبة *" : "Required Products *"}</label>
            <textarea
              name="primaryProducts"
              value={formData.primaryProducts}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              required
              placeholder={isArabic ? "اذكر المنتجات التي تحتاج لشرائها..." : "Describe the products you need to purchase..."}
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "حجم المشتريات السنوية" : "Annual Purchase Volume"}</label>
            <select
              name="annualPurchaseVolume"
              value={formData.annualPurchaseVolume}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="">{isArabic ? "اختر حجم المشتريات" : "Select Purchase Volume"}</option>
              <option value="under_100k">{isArabic ? "أقل من 100 ألف دولار" : "Under $100K"}</option>
              <option value="100k_500k">{isArabic ? "100-500 ألف دولار" : "$100K - $500K"}</option>
              <option value="500k_1m">{isArabic ? "500 ألف - 1 مليون دولار" : "$500K - $1M"}</option>
              <option value="1m_5m">{isArabic ? "1-5 مليون دولار" : "$1M - $5M"}</option>
              <option value="over_5m">{isArabic ? "أكثر من 5 مليون دولار" : "Over $5M"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "معدل الشراء" : "Purchase Frequency"}</label>
            <select
              name="purchaseFrequency"
              value={formData.purchaseFrequency}
              onChange={handleInputChange}
              className="form-control"
            >
              <option value="">{isArabic ? "اختر معدل الشراء" : "Select Purchase Frequency"}</option>
              <option value="monthly">{isArabic ? "شهرياً" : "Monthly"}</option>
              <option value="quarterly">{isArabic ? "كل 3 شهور" : "Quarterly"}</option>
              <option value="biannually">{isArabic ? "نصف سنوي" : "Bi-annually"}</option>
              <option value="annually">{isArabic ? "سنوياً" : "Annually"}</option>
              <option value="project_based">{isArabic ? "حسب المشروع" : "Project-based"}</option>
            </select>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "متطلبات الجودة والمعايير" : "Quality Requirements & Standards"}</label>
            <textarea
              name="qualityRequirements"
              value={formData.qualityRequirements}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر متطلبات الجودة والشهادات المطلوبة..." : "Describe quality requirements and certifications needed..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المناطق المفضلة للموردين" : "Preferred Supplier Regions"}</label>
            <div className="checkbox-group">
              {[
                { value: "egypt", label: isArabic ? "مصر" : "Egypt" },
                { value: "mena", label: isArabic ? "الشرق الأوسط وشمال إفريقيا" : "MENA Region" },
                { value: "africa", label: isArabic ? "إفريقيا" : "Africa" },
                { value: "europe", label: isArabic ? "أوروبا" : "Europe" },
                { value: "asia", label: isArabic ? "آسيا" : "Asia" },
                { value: "americas", label: isArabic ? "الأمريكتين" : "Americas" }
              ].map(region => (
                <div key={region.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={region.value}
                    name="preferredSupplierRegions"
                    value={region.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={region.value}>{region.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContactInfo = () => (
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
            <label>{isArabic ? "العنوان" : "Address"}</label>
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
            <label>{isArabic ? "الترخيص التجاري" : "Business License"}</label>
            <input
              type="file"
              name="businessLicense"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الموردون السابقون" : "Previous Suppliers"}</label>
            <textarea
              name="previousSuppliers"
              value={formData.previousSuppliers}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر أسماء الموردين السابقين..." : "List previous suppliers..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المراجع التجارية" : "Business References"}</label>
            <textarea
              name="references"
              value={formData.references}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر المراجع التجارية..." : "Provide business references..."}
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
        return renderProcurementInfo();
      case 4:
        return renderContactInfo();
      default:
        return renderPersonalInfo();
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: isArabic ? "البيانات الشخصية" : "Personal Information",
      2: isArabic ? "معلومات الشركة" : "Company Information",
      3: isArabic ? "احتياجات الشراء" : "Procurement Needs",
      4: isArabic ? "معلومات الاتصال" : "Contact & Documents"
    };
    return titles[currentStep];
  };

  return (
    <>
      <BreadCrumb title={isArabic ? "تسجيل مشتري" : "Buyer Registration"} />
      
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
            <form onSubmit={handleSubmit} className="buyer-form">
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

export default BuyerRegistration;
