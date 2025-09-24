import React from "react";
import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.scss";

const LanguageSwitcher = ({ className = "" }) => {
  const { i18n, t } = useTranslation();

  const currentLang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const toggleLanguage = () => {
    const newLang = currentLang === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
  };

  return (
    <div className={`language-switcher ${className}`}>
      <button
        type="button"
        onClick={toggleLanguage}
        className="language-switch-btn"
        aria-label={t("language.label")}
      >
        <span className="language-icon">🌐</span>
        <span className="language-text">
          {currentLang === "ar" ? t("language.en") : t("language.ar")}
        </span>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
