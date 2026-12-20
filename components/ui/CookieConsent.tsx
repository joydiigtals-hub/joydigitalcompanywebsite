"use client";

import React, { useState, useEffect } from "react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("joydigital_cookie_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("joydigital_cookie_consent", "granted");
    setShowBanner(false);
    
    // Update GA4 Consent Mode
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
        analytics_storage: "granted",
      });
    }
  };

  const handleDecline = () => {
    localStorage.setItem("joydigital_cookie_consent", "denied");
    setShowBanner(false);

    // Update GA4 Consent Mode to denied
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-[64px] lg:bottom-0 left-0 w-full bg-[#3B1580] border-t border-[#FFFFFF]/20 p-3.5 md:p-5 z-50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="text-left flex-1 max-w-4xl">
        <p className="text-white text-xs sm:text-sm font-bold mb-0.5">We Value Your Privacy</p>
        <p className="text-[#FFFFFF]/80 text-[11px] sm:text-xs leading-relaxed">
          We use cookies to enhance your browsing experience and analyze traffic. By clicking &ldquo;Accept All&rdquo;, you consent to our use of cookies.
        </p>
      </div>
      <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
        <button
          onClick={handleDecline}
          className="flex-1 md:flex-none px-4 py-2 rounded-xl border border-[#FFFFFF]/30 text-[#FFFFFF] hover:bg-[#FFFFFF]/10 text-xs font-bold transition-colors cursor-pointer"
        >
          Decline
        </button>
        <button
          onClick={handleAccept}
          className="flex-1 md:flex-none px-4 py-2 rounded-xl bg-[#C9F600] hover:bg-[#b8f000] text-[#3B1580] text-xs font-black shadow-lg transition-colors cursor-pointer"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
