"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const GetQuoteModal = dynamic(() => import("@/components/ui/GetQuoteModal"), {
  ssr: false,
});

import { COUNTRY_LANDING_DATA } from "@/data/countryLandingData";
import { PRICING, PRICING_NOTE } from "@/config/pricing";

interface PricingSectionProps {
  country?: string;
}

export default function PricingSection({ country = "in" }: PricingSectionProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    name: string;
    notes: string;
  } | null>(null);

  const countryLower = (country || "").toLowerCase();
  const isIndia = countryLower === "in";

  const pricing = {
    starterPrice: isIndia ? PRICING.staticStarter.inr : PRICING.staticStarter.usd,
    growthPrice: isIndia ? PRICING.staticBusinessGrowth.inr : PRICING.staticBusinessGrowth.usd,
    enterprisePrice: isIndia ? PRICING.customBusinessWebsite.inr : PRICING.customBusinessWebsite.usd,
  };

  const handleOpenQuote = (name: string, notes: string) => {
    if (typeof window !== "undefined") {
      const tracker = (window as unknown as { trackJoyDigitalEvent?: (e: string, d: object) => void }).trackJoyDigitalEvent;
      if (typeof tracker === "function") {
        tracker("cta_click", { button_text: `Enquire Now - ${name}`, location: "homepage_packages" });
      }
    }
    setSelectedPlan({ name, notes });
    setIsQuoteOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {/* Card 1: Starter Website */}
        <div className="bg-[#3B1580] border border-[#FFFFFF]/20 p-8 rounded-[24px] shadow-sm flex flex-col justify-between text-left hover:shadow-xl hover:border-[#C9F600] transition-all duration-300 reveal-hidden group">
          <div>
            <span className="inline-block bg-[#3B1580] text-[#C9F600] border border-[#FFFFFF]/20 font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              Starter
            </span>
            <h3 className="text-xl font-bold text-[#FFFFFF] mb-2 transition-colors tracking-tight">
              Starter Website
            </h3>
            <p className="text-xs text-[#FFFFFF]/80 leading-relaxed mb-6 font-medium min-h-[36px]">
              For small businesses that need a clean, trustworthy online presence to start getting enquiries.
            </p>

            {/* Pricing Badge */}
            <div className="mb-6 p-3.5 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#FFFFFF]/70 uppercase tracking-wider">Starting from</span>
                <span className="text-lg font-extrabold text-[#C9F600]">{pricing.starterPrice}</span>
              </div>
              <span className="text-[10px] font-bold text-[#FFFFFF]/85 bg-[#FFFFFF]/10 px-2.5 py-1 rounded-md border border-[#FFFFFF]/15">
                7–10 days
              </span>
            </div>

            <ul className="flex flex-col gap-3 text-xs text-[#FFFFFF]/90 font-medium border-t border-[#FFFFFF]/15 pt-6 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Fast, mobile-friendly design for your brand</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Direct WhatsApp &amp; click-to-call buttons</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Enquiry form straight to your email &amp; phone</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Set up so Google can find all your pages</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Visitor &amp; enquiry tracking configured</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() =>
              handleOpenQuote(
                "Starter Website",
                "Interested in Starter Website package. Please share custom quotation and deliverables."
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 text-center bg-[#3B1580] hover:bg-[#3B1580]/80 text-[#FFFFFF] border border-[#FFFFFF]/30 hover:border-[#C9F600] hover:text-[#C9F600] font-bold text-xs py-3.5 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 2: Business Growth Website (Recommended) */}
        <div className="bg-[#3B1580] border-2 border-[#C9F600] p-8 rounded-[24px] shadow-2xl flex flex-col justify-between text-left transition-all duration-300 reveal-hidden group relative lg:-translate-y-2 z-10">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="bg-[#C9F600] text-[#3B1580] font-bold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
              ★ Most Recommended
            </span>
          </div>
          <div>
            <span className="inline-block bg-[#3B1580] text-[#C9F600] border border-[#FFFFFF]/20 font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              Growth + Admin Panel
            </span>
            <h3 className="text-xl font-bold text-[#FFFFFF] mb-2 transition-colors tracking-tight">
              Website + Admin Panel
            </h3>
            <p className="text-xs text-[#FFFFFF]/80 leading-relaxed mb-6 font-medium min-h-[36px]">
              For tour operators and growing businesses who want to update packages, blogs, and SEO themselves (You &amp; Me Voyage model).
            </p>

            {/* Pricing Badge */}
            <div className="mb-6 p-3.5 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#FFFFFF]/70 uppercase tracking-wider">Starting from</span>
                <span className="text-lg font-extrabold text-[#C9F600]">{pricing.growthPrice}</span>
              </div>
              <span className="text-[10px] font-bold text-[#FFFFFF]/85 bg-[#FFFFFF]/10 px-2.5 py-1 rounded-md border border-[#FFFFFF]/15">
                2–3 weeks
              </span>
            </div>

            <ul className="flex flex-col gap-3 text-xs text-[#FFFFFF]/90 font-medium border-t border-[#FFFFFF]/15 pt-6 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Easy admin panel — edit pages &amp; SEO yourself</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Showcase tour packages, itineraries, or services</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Fast loading on phones to reduce drop-offs</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> WhatsApp &amp; email enquiry alerts built in</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Built-in blog to rank for customer searches</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() =>
              handleOpenQuote(
                "Website + Admin Panel",
                "Interested in the Website + Custom Admin Panel package (You & Me Voyage model). Please share quotation and timeline."
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 text-center bg-[#C9F600] hover:opacity-90 text-[#3B1580] font-bold text-xs py-3.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 3: Custom Business Website */}
        <div className="bg-[#3B1580] border border-[#FFFFFF]/20 p-8 rounded-[24px] shadow-sm flex flex-col justify-between text-left hover:shadow-xl hover:border-[#C9F600] transition-all duration-300 reveal-hidden group">
          <div>
            <span className="inline-block bg-[#3B1580] text-[#C9F600] border border-[#FFFFFF]/20 font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              Custom
            </span>
            <h3 className="text-xl font-bold text-[#FFFFFF] mb-2 transition-colors tracking-tight">
              Custom Business Website
            </h3>
            <p className="text-xs text-[#FFFFFF]/80 leading-relaxed mb-6 font-medium min-h-[36px]">
              For larger companies needing online payments, booking flows, multi-page growth, or custom integrations.
            </p>

            {/* Pricing Badge */}
            <div className="mb-6 p-3.5 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-[#FFFFFF]/70 uppercase tracking-wider">Starting from</span>
                <span className="text-lg font-extrabold text-[#C9F600]">{pricing.enterprisePrice}</span>
              </div>
              <span className="text-[10px] font-bold text-[#FFFFFF]/85 bg-[#FFFFFF]/10 px-2.5 py-1 rounded-md border border-[#FFFFFF]/15">
                3–6 weeks
              </span>
            </div>

            <ul className="flex flex-col gap-3 text-xs text-[#FFFFFF]/90 font-medium border-t border-[#FFFFFF]/15 pt-6 mb-8">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Online booking, cart, or payment gateway setup</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Full admin dashboard for orders, leads &amp; content</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Connect your CRM, WhatsApp, or email tools</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Keyword plan &amp; SEO structure for your market</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> 100% ownership &amp; ongoing support when needed</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() =>
              handleOpenQuote(
                "Custom Business Website",
                "Interested in Custom Business Website package. Please connect me with an engineering lead for scoping."
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 text-center bg-[#3B1580] hover:bg-[#3B1580]/80 text-[#FFFFFF] border border-[#FFFFFF]/30 hover:border-[#C9F600] hover:text-[#C9F600] font-bold text-xs py-3.5 rounded-xl shadow-xs hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-xs text-center text-[#FFFFFF]/60 mt-8 max-w-2xl mx-auto font-medium">
        {PRICING_NOTE}
      </p>

      {/* Modal Integration */}
      <GetQuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        showTrigger={false}
        source={`Homepage - ${selectedPlan?.name || "Website Package"}`}
        packageName={selectedPlan?.name}
        defaultService="Custom Next.js Development"
        initialNotes={selectedPlan?.notes}
      />
    </>
  );
}
