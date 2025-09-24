import React from "react";
import { Link } from "react-router-dom";

const AdvertisementBanner = ({
  size = "medium",
  className = "",
  showCloseButton = false,
  onClose
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "w-full max-w-xs h-24";
      case "medium":
        return "w-full max-w-md h-32";
      case "large":
        return "w-full max-w-2xl h-48";
      case "full-width":
        return "w-full h-32";
      case "sidebar":
        return "w-full h-64";
      default:
        return "w-full max-w-md h-32";
    }
  };

  const placeholderImages = {
    small: "https://placehold.co/320x96/6366f1/ffffff?text=Ad+Banner+Small",
    medium: "https://placehold.co/448x128/dc2626/ffffff?text=Ad+Banner+Medium",
    large: "https://placehold.co/672x192/059669/ffffff?text=Ad+Banner+Large",
    "full-width": "https://placehold.co/1200x128/7c3aed/ffffff?text=Ad+Banner+Full+Width",
    sidebar: "https://placehold.co/300x256/ea580c/ffffff?text=Sidebar+Ad"
  };

  return (
    <div className={`relative ${className}`}>
      <div className={`bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg overflow-hidden shadow-lg border border-gray-200 ${getSizeClasses()}`}>
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 z-10"
          >
            ×
          </button>
        )}

        <Link to="#" className="block w-full h-full">
          <img
            src={placeholderImages[size]}
            alt="Advertisement Banner"
            className="w-full h-full object-cover hover:opacity-90 transition-opacity duration-300"
          />
        </Link>

        {/* Optional overlay for more professional look */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );
};

export default AdvertisementBanner;
