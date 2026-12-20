"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";

export default function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID || "G-HSGZ10PXTG";

  useEffect(() => {
    // Initialize dataLayer and gtag early so tracking calls are buffered
    if (typeof window !== "undefined") {
      (window as any).dataLayer = (window as any).dataLayer || [];
      if (!(window as any).gtag) {
        (window as any).gtag = function () {
          (window as any).dataLayer.push(arguments);
        };
      }

      // Define window.trackJoyDigitalEvent globally on component mount
      (window as any).trackJoyDigitalEvent = (eventName: string, params?: Record<string, any>) => {
        const payload = params || {};
        
        // 1. Log to console in development
        if (process.env.NODE_ENV === "development") {
          console.log(`[JoyDigital Analytics] Event: ${eventName}`, payload);
        }

        // 2. Dispatch to GA4 gtag
        const gtag = (window as any).gtag;
        if (typeof gtag === "function") {
          gtag("event", eventName, payload);
        }

        // 3. Dispatch to Microsoft Clarity custom event
        const clarity = (window as any).clarity;
        if (typeof clarity === "function") {
          clarity("event", eventName, payload);
        }
      };
    }
  }, []);

  return (
    <>
      <Script
        id="gtag-script"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;

            // Consent Mode v2: measure analytics by default (respect saved decline) while keeping ads denied until accepted
            var savedConsent = null;
            try {
              savedConsent = window.localStorage.getItem('joydigital_cookie_consent');
            } catch (e) {}

            gtag('consent', 'default', {
              'ad_storage': savedConsent === 'granted' ? 'granted' : 'denied',
              'ad_user_data': savedConsent === 'granted' ? 'granted' : 'denied',
              'ad_personalization': savedConsent === 'granted' ? 'granted' : 'denied',
              'analytics_storage': savedConsent === 'denied' ? 'denied' : 'granted'
            });

            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
