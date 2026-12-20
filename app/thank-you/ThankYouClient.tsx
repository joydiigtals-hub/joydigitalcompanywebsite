"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "";
  const service = searchParams.get("service") || "Web Design & Development";

  const handleWaClick = () => {
    if (typeof window !== "undefined") {
      const tracker = (window as any).trackJoyDigitalEvent;
      if (typeof tracker === "function") {
        tracker("whatsapp_click", { location: "thank_you_page" });
      }
    }
  };

  const waText = name
    ? `Hi Joy Digital team! I am ${name}. I just submitted an inquiry for ${service} on your website. Can we discuss next steps?`
    : `Hi Joy Digital team! I just submitted an inquiry on your website and would like to get a fast quote.`;

  const waUrl = `https://wa.me/919080026133?text=${encodeURIComponent(waText)}`;

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10 text-center w-full">
      {/* 1. Animated Success Icon */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 flex items-center justify-center">
        <span className="absolute inset-0 bg-emerald-400/20 rounded-full animate-ping opacity-75" />
        <span className="absolute -inset-2 bg-emerald-400/10 rounded-full animate-pulse" />
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-full shadow-[0_8px_32px_rgba(16,185,129,0.4)] flex items-center justify-center text-white text-2xl sm:text-3xl relative z-10">
          <i className="fa-solid fa-check" />
        </div>
      </div>

      {/* 2. Badge & Main Title */}
      <div className="inline-flex items-center gap-2 bg-[#C9F600]/15 text-[#C9F600] font-extrabold text-[11px] uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#C9F600]/35 mb-5">
        <span className="w-2 h-2 rounded-full bg-[#C9F600] animate-pulse" />
        Inquiry Successfully Received
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#FFFFFF] tracking-tight mb-4 leading-tight">
        {name ? `Thank You, ${name}!` : "Thank You!"}
      </h1>

      <p className="text-sm sm:text-base text-[#D9CCF5] max-w-xl mx-auto mb-10 leading-relaxed font-medium">
        {name
          ? `We received your request for ${service}. We will review your requirements and get back to you with clear next steps.`
          : "We received your request and will reach out shortly with a tailored project scope and quote."}
      </p>

      {/* 3. WHATSAPP INSTANT ACTION CARD */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0F766E] text-white rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 text-left border border-emerald-400/35">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-teal-300/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 text-[#C9F600] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-white/20">
              <i className="fa-brands fa-whatsapp text-sm text-[#C9F600]" />
              <span>Faster Reply on WhatsApp</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-snug">
              Want Your Quote Faster?
            </h2>
            <p className="text-xs sm:text-sm text-emerald-50/95 font-medium max-w-md leading-relaxed">
              Skip waiting for email. Tap below to message us directly on WhatsApp (<span className="font-bold text-white">+91 90800 26133</span>).
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWaClick}
            className="shrink-0 w-full md:w-auto bg-[#C9F600] hover:bg-[#D8FF3A] text-[#260B5E] font-extrabold px-6 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
          >
            <i className="fa-brands fa-whatsapp text-2xl text-[#065F46]" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-[#260B5E]/80 font-extrabold uppercase tracking-wider">Fast Track</span>
              <span className="text-xs sm:text-sm font-black text-[#260B5E]">WhatsApp Us Now →</span>
            </div>
          </a>
        </div>
      </div>

      {/* 4. STRUCTURED CONFIRMATION TICKET & ROADMAP */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-left mb-10">
        {/* Ticket Summary Card (5 cols) */}
        <div className="md:col-span-5 bg-[#260B5E] border border-white/15 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <span>Summary</span>
              <span className="text-[10px] text-emerald-300 font-bold bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Received
              </span>
            </h3>
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[10px] text-[#D9CCF5]/70 font-bold uppercase tracking-wider block mb-0.5">Name</span>
                <span className="font-bold text-white text-sm">{name || "Valued Client"}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#D9CCF5]/70 font-bold uppercase tracking-wider block mb-1">Enquiry For</span>
                <span className="font-bold text-[#C9F600] bg-[#C9F600]/10 px-2.5 py-1 rounded-lg text-[11px] inline-block border border-[#C9F600]/25">
                  {service}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-[#D9CCF5]/70 font-bold uppercase tracking-wider block mb-0.5">Expected Reply</span>
                <span className="font-semibold text-[#D9CCF5]">Within 1 business day</span>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-white/10 mt-5 text-[11px] font-medium text-[#D9CCF5]/75 flex items-center gap-2">
            <i className="fa-solid fa-lock text-[#C9F600] text-xs" /> Private &amp; confidential — no spam
          </div>
        </div>

        {/* Next Steps Roadmap (7 cols) */}
        <div className="md:col-span-7 bg-[#260B5E] border border-white/15 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xs font-black text-white uppercase tracking-wider mb-5 flex items-center gap-2 border-b border-white/10 pb-3">
            <i className="fa-solid fa-route text-[#C9F600]" /> What Happens Next?
          </h3>
          <div className="space-y-5 text-xs">
            <div className="flex items-start gap-3.5">
              <div className="w-7 h-7 rounded-xl bg-[#C9F600]/15 text-[#C9F600] border border-[#C9F600]/30 flex items-center justify-center shrink-0 font-black text-xs">
                1
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">We Review Your Request</h4>
                <p className="text-[#D9CCF5]/85 text-xs mt-0.5 leading-relaxed">
                  We check your goals, current site (if any), and the features you need.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-7 h-7 rounded-xl bg-[#C9F600]/15 text-[#C9F600] border border-[#C9F600]/30 flex items-center justify-center shrink-0 font-black text-xs">
                2
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Clear Quote &amp; Timeline</h4>
                <p className="text-[#D9CCF5]/85 text-xs mt-0.5 leading-relaxed">
                  You get a simple proposal with scope, timeline, and honest pricing—no jargon.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-7 h-7 rounded-xl bg-[#C9F600]/15 text-[#C9F600] border border-[#C9F600]/30 flex items-center justify-center shrink-0 font-black text-xs">
                3
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Quick Call or WhatsApp Chat</h4>
                <p className="text-[#D9CCF5]/85 text-xs mt-0.5 leading-relaxed">
                  We show you our live admin panel demo and finalize your launch plan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Action Links */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="bg-[#C9F600] hover:bg-[#D8FF3A] text-[#3B1580] font-extrabold text-xs px-6 py-3.5 rounded-xl shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
          Return to Homepage
        </Link>
        <a
          href="https://www.youandmevoyage.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#260B5E] border border-white/25 hover:border-[#C9F600] text-white hover:text-[#C9F600] font-bold text-xs px-6 py-3.5 rounded-xl shadow-sm hover:-translate-y-0.5 transition-all duration-200"
        >
          See Live Demo (You &amp; Me Voyage) ↗
        </a>
        <Link
          href="/portfolio"
          className="bg-transparent hover:bg-white/10 text-[#D9CCF5] hover:text-white font-bold text-xs px-5 py-3.5 rounded-xl border border-white/20 transition-all duration-200"
        >
          View Portfolio
        </Link>
      </div>
    </div>
  );
}

export default function ThankYouClient() {
  return (
    <>
      <Header />
      <main className="bg-[#3B1580] text-white min-h-screen pt-28 sm:pt-32 pb-24 flex items-center justify-center relative overflow-hidden">
        {/* Subtle brand ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[620px] h-[620px] bg-[#C9F600]/[0.07] rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#4D1FA3]/40 rounded-full blur-[120px] pointer-events-none" />
        
        <Suspense fallback={
          <div className="text-center py-20 text-xs font-bold text-[#D9CCF5]">Loading confirmation...</div>
        }>
          <ThankYouContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
