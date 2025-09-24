import React, { useRef, useState } from "react";
import { useGSAP } from "@/lib/gsapConfig.JS";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const ScrollUpBtn = () => {
  const container = useRef();
  const scrollUpBtnRef = useRef();
  const chatBtnRef = useRef();
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: "bot", text: "ما هي اللغة التي تفضلها؟\nWhat language do you prefer?", time: new Date() }
  ]);
  const { i18n } = useTranslation();
  const location = useLocation();

  // Check if we're on the homepage
  const isHomePage = location.pathname === "/ocean-cargo" && location.search.includes("h=style3");

  useGSAP(
    (context, contextSafe) => {
      const onClickGood = contextSafe(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });

      const toggleChat = contextSafe(() => {
        setIsOpen(!isOpen);
      });

      const handleScroll = contextSafe(() => {
        const scrollPosition = window.scrollY;
        setIsVisible(scrollPosition >= 350);
      });

      if (scrollUpBtnRef.current) {
        scrollUpBtnRef.current.addEventListener("click", onClickGood);
      }
      if (chatBtnRef.current) {
        chatBtnRef.current.addEventListener("click", toggleChat);
      }
      document.addEventListener("scroll", handleScroll);

      return () => {
        if (scrollUpBtnRef.current) {
          scrollUpBtnRef.current.removeEventListener("click", onClickGood);
        }
        if (chatBtnRef.current) {
          chatBtnRef.current.removeEventListener("click", toggleChat);
        }
        document.removeEventListener("scroll", handleScroll);
      };
    },
    { scope: container }
  );

  const selectLanguage = (language) => {
    i18n.changeLanguage(language);
    setMessages(prev => [...prev, {
      type: "user",
      text: language === "ar" ? "العربية" : "English",
      time: new Date()
    }]);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        type: "bot",
        text: language === "ar" ? "تم تغيير اللغة إلى العربية! 🎉" : "Language changed to English! 🎉",
        time: new Date()
      }]);
    }, 500);
  };

  return (
    <div ref={container}>
      {/* Original Scroll Up Button */}
      <span
        className={`cs_scrollup ${isVisible ? "cs_scrollup_show" : ""}`}
        ref={scrollUpBtnRef}
        style={{ right: '80px' }} // Move it to the left to make space for chatbot
      >
        <i className="flaticon-top"></i>
      </span>

      {/* Chatbot Button - Same position as scroll up */}
      <div 
        className={`cs_scrollup ${isVisible ? "cs_scrollup_show" : ""}`}
        ref={chatBtnRef}
        style={{
          background: 'linear-gradient(135deg, #dc2626, #ef4444)',
          border: '3px solid white',
          boxShadow: '0 8px 25px rgba(220, 38, 38, 0.4), 0 0 15px rgba(220, 38, 38, 0.2)',
          animation: 'pulse 2s infinite',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <span style={{ fontSize: '24px' }}>🤖</span>
      </div>

      {/* Chat Box */}
      {isOpen && isVisible && (
        <div 
          className="fixed w-80 max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
          style={{
            bottom: '80px',
            right: '20px',
            zIndex: 9999
          }}
        >
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span>🤖</span>
                </div>
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs opacity-90">Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                    message.type === 'user'
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="whitespace-pre-line">{message.text}</div>
                  <div className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-red-100' : 'text-gray-500'
                  }`}>
                    {message.time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Language Selection */}
          <div className="p-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center">Choose your language:</p>
            <div className="flex space-x-2">
              <button
                onClick={() => selectLanguage('ar')}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                العربية
              </button>
              <button
                onClick={() => selectLanguage('en')}
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                English
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay to close chat when clicking outside */}
      {isOpen && isVisible && (
        <div
          className="fixed inset-0"
          style={{ zIndex: 9998 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ScrollUpBtn;
