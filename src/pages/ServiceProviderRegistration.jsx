import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import BreadCrumb from "@/components/BreadCrumb/BreadCrumb";
import { useSpring, animated } from '@react-spring/web';
import "./RegistrationForms.scss";

const ServiceProviderRegistration = () => {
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
    
    // Service Information
    serviceCategories: [],
    primaryServices: "",
    serviceRegions: [],
    clientTypes: [],
    experienceYears: "",
    
    // Certifications & Qualifications
    professionalCertifications: "",
    industryExperience: "",
    keyCompetencies: "",
    
    // Address Information
    country: "",
    city: "",
    address: "",
    postalCode: "",
    
    // Portfolio & Documents
    companyProfile: null,
    serviceBrochure: null,
    certificationFiles: null,
    portfolioSamples: null,
    clientReferences: "",
    previousProjects: ""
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
    console.log('Service Provider Registration Data:', formData);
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
            <label>{isArabic ? "سنوات الخبرة *" : "Years of Experience *"}</label>
            <select
              name="experienceYears"
              value={formData.experienceYears}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر سنوات الخبرة" : "Select Experience Years"}</option>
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
        <i className="flaticon-briefcase"></i>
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
            <label>{isArabic ? "نوع الخدمة *" : "Service Type *"}</label>
            <select
              name="companyType"
              value={formData.companyType}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="">{isArabic ? "اختر نوع الخدمة" : "Select Service Type"}</option>
              <option value="consulting">{isArabic ? "استشارات" : "Consulting"}</option>
              <option value="logistics">{isArabic ? "خدمات لوجستية" : "Logistics Services"}</option>
              <option value="legal">{isArabic ? "خدمات قانونية" : "Legal Services"}</option>
              <option value="financial">{isArabic ? "خدمات مالية" : "Financial Services"}</option>
              <option value="technical">{isArabic ? "خدمات تقنية" : "Technical Services"}</option>
              <option value="marketing">{isArabic ? "خدمات تسويقية" : "Marketing Services"}</option>
              <option value="training">{isArabic ? "تدريب وتطوير" : "Training & Development"}</option>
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
              <option value="freelancer">{isArabic ? "مستقل" : "Freelancer"}</option>
              <option value="small">{isArabic ? "صغيرة (2-10 موظف)" : "Small (2-10 employees)"}</option>
              <option value="medium">{isArabic ? "متوسطة (11-50 موظف)" : "Medium (11-50 employees)"}</option>
              <option value="large">{isArabic ? "كبيرة (50+ موظف)" : "Large (50+ employees)"}</option>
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
            <label>{isArabic ? "فئات الخدمات *" : "Service Categories *"}</label>
            <div className="checkbox-group">
              {[
                { value: "strategy", label: isArabic ? "استشارات استراتيجية" : "Strategic Consulting" },
                { value: "operations", label: isArabic ? "استشارات العمليات" : "Operations Consulting" },
                { value: "it", label: isArabic ? "خدمات تقنية المعلومات" : "IT Services" },
                { value: "hr", label: isArabic ? "إدارة الموارد البشرية" : "HR Services" },
                { value: "finance", label: isArabic ? "خدمات مالية ومحاسبية" : "Finance & Accounting" },
                { value: "marketing", label: isArabic ? "تسويق ورقمنة" : "Marketing & Digital" },
                { value: "legal", label: isArabic ? "خدمات قانونية" : "Legal Services" },
                { value: "logistics", label: isArabic ? "لوجستيات وشحن" : "Logistics & Shipping" }
              ].map(category => (
                <div key={category.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={category.value}
                    name="serviceCategories"
                    value={category.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={category.value}>{category.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderServiceDetails = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-service"></i>
        {isArabic ? "تفاصيل الخدمات" : "Service Details"}
      </h3>
      
      <div className="row g-3">
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الخدمات الأساسية *" : "Primary Services *"}</label>
            <textarea
              name="primaryServices"
              value={formData.primaryServices}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              required
              placeholder={isArabic ? "اوصف خدماتك الأساسية بالتفصيل..." : "Describe your primary services in detail..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المناطق الجغرافية للخدمة" : "Service Regions"}</label>
            <div className="checkbox-group">
              {[
                { value: "local", label: isArabic ? "محلي (نفس المدينة)" : "Local (Same City)" },
                { value: "national", label: isArabic ? "وطني (داخل البلد)" : "National (Within Country)" },
                { value: "regional", label: isArabic ? "إقليمي (المنطقة)" : "Regional" },
                { value: "international", label: isArabic ? "دولي" : "International" },
                { value: "remote", label: isArabic ? "عن بُعد" : "Remote Services" }
              ].map(region => (
                <div key={region.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={region.value}
                    name="serviceRegions"
                    value={region.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={region.value}>{region.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "أنواع العملاء المستهدفين" : "Target Client Types"}</label>
            <div className="checkbox-group">
              {[
                { value: "manufacturers", label: isArabic ? "مصنعين" : "Manufacturers" },
                { value: "exporters", label: isArabic ? "مصدرين" : "Exporters" },
                { value: "importers", label: isArabic ? "مستوردين" : "Importers" },
                { value: "distributors", label: isArabic ? "موزعين" : "Distributors" },
                { value: "government", label: isArabic ? "جهات حكومية" : "Government Entities" },
                { value: "startups", label: isArabic ? "الشركات الناشئة" : "Startups" },
                { value: "sme", label: isArabic ? "المشاريع الصغيرة والمتوسطة" : "SMEs" },
                { value: "large_corporations", label: isArabic ? "الشركات الكبيرة" : "Large Corporations" }
              ].map(client => (
                <div key={client.value} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={client.value}
                    name="clientTypes"
                    value={client.value}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={client.value}>{client.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الشهادات المهنية" : "Professional Certifications"}</label>
            <textarea
              name="professionalCertifications"
              value={formData.professionalCertifications}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر الشهادات المهنية والتخصصات..." : "List professional certifications and specializations..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الخبرة في الصناعات" : "Industry Experience"}</label>
            <textarea
              name="industryExperience"
              value={formData.industryExperience}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر خبرتك في الصناعات المختلفة..." : "Describe your experience in different industries..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "الكفاءات الأساسية" : "Key Competencies"}</label>
            <textarea
              name="keyCompetencies"
              value={formData.keyCompetencies}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر مهاراتك وكفاءاتك الأساسية..." : "List your key skills and competencies..."}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderContactAndPortfolio = () => (
    <div className="form-section">
      <h3 className="section-title">
        <i className="flaticon-portfolio"></i>
        {isArabic ? "معلومات الاتصال والأعمال السابقة" : "Contact Information & Portfolio"}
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
            <label>{isArabic ? "بروشور الخدمات" : "Service Brochure"}</label>
            <input
              type="file"
              name="serviceBrochure"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "ملفات الشهادات" : "Certification Files"}</label>
            <input
              type="file"
              name="certificationFiles"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
            />
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="form-group">
            <label>{isArabic ? "نماذج من الأعمال" : "Portfolio Samples"}</label>
            <input
              type="file"
              name="portfolioSamples"
              onChange={handleInputChange}
              className="form-control"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              multiple
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المراجع من العملاء" : "Client References"}</label>
            <textarea
              name="clientReferences"
              value={formData.clientReferences}
              onChange={handleInputChange}
              className="form-control"
              rows="3"
              placeholder={isArabic ? "اذكر أسماء العملاء السابقين ومعلومات الاتصال..." : "List previous clients and contact information..."}
            />
          </div>
        </div>
        
        <div className="col-12">
          <div className="form-group">
            <label>{isArabic ? "المشاريع السابقة" : "Previous Projects"}</label>
            <textarea
              name="previousProjects"
              value={formData.previousProjects}
              onChange={handleInputChange}
              className="form-control"
              rows="4"
              placeholder={isArabic ? "اوصف أهم المشاريع التي نفذتها..." : "Describe key projects you have completed..."}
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
        return renderServiceDetails();
      case 4:
        return renderContactAndPortfolio();
      default:
        return renderPersonalInfo();
    }
  };

  const getStepTitle = () => {
    const titles = {
      1: isArabic ? "البيانات الشخصية" : "Personal Information",
      2: isArabic ? "معلومات الشركة" : "Company Information",
      3: isArabic ? "تفاصيل الخدمات" : "Service Details",
      4: isArabic ? "الاتصال والأعمال" : "Contact & Portfolio"
    };
    return titles[currentStep];
  };

  return (
    <>
      <BreadCrumb title={isArabic ? "تسجيل مقدم خدمة" : "Service Provider Registration"} />
      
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
            <form onSubmit={handleSubmit} className="service-provider-form">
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

export default ServiceProviderRegistration;
