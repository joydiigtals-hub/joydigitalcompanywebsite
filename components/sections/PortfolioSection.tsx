"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import TrackedWaLink from "@/components/ui/TrackedWaLink";

export default function PortfolioSection() {
  const features = [
    "Next.js high-speed architecture with built-in SEO optimization.",
    "Custom UI/UX tailored with brand logo and color palette.",
    "Online booking system & dynamic package/itinerary showcase.",
    "In-built Admin Panel (client can update SEO keywords and content independently).",
    "Instant WhatsApp & Social Media integrations for high organic lead conversions.",
  ];

  return (
    <section id="featured-work" className="py-24 bg-[#3B1580] text-[#FFFFFF] border-b border-[#FFFFFF]/15">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 reveal-hidden text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
            Featured Client Work
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Website + Custom Admin Panel
          </h2>
          <p className="text-[#FFFFFF]/80 text-lg">
            See how we engineered a fast, lead-generating travel portal with a full custom admin dashboard for our client in Chennai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* LEFT: Project Details */}
          <div className="flex flex-col space-y-8 reveal-hidden lg:sticky lg:top-32">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C9F600]/15 border border-[#C9F600]/30 text-[#C9F600] text-xs font-bold mb-6">
                <i className="fa-solid fa-sparkles text-[#C9F600]" /> Featured Travel Portal
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-4 text-white">
                You & Me Voyage
              </h3>
              <p className="text-xl text-[#FFFFFF]/80 font-medium leading-relaxed">
                High-performance, mobile-responsive travel booking platform focused on Europe tours for couples and families.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-2 border-b border-[#FFFFFF]/15 pb-2 text-[#FFFFFF]">Key Features Delivered</h3>
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-[#FFFFFF]/80 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#C9F600] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>

            {/* Admin Panel Spotlight */}
            <div className="bg-[#260B5E]/90 border border-[#C9F600]/35 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C9F600]">
                  Built-in Admin Panel — No Developer Needed
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#FFFFFF]/90 font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Add or edit tour packages</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Update itineraries &amp; pricing</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Edit Google SEO titles yourself</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#C9F600] shrink-0" /> Publish blogs &amp; track enquiries</div>
              </div>
              <TrackedWaLink
                href="https://wa.me/919080026133?text=Hi%20Joy%20Digital,%20please%20show%20me%20a%20live%20demo%20of%20the%20admin%20panel."
                location="admin_panel_demo_cta"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#C9F600] hover:underline pt-1"
              >
                <i className="fa-brands fa-whatsapp text-sm" />
                <span>Request a Live Admin Panel Walkthrough →</span>
              </TrackedWaLink>
            </div>

            <div className="bg-[#3B1580] border border-[#FFFFFF]/20 rounded-2xl p-6 relative">
              <i className="fa-solid fa-quote-left text-3xl text-[#C9F600]/20 absolute top-4 right-4" />
              <p className="text-sm italic text-[#FFFFFF]/80 relative z-10 leading-relaxed mb-4">
                "Joy Digital did an amazing job. The website looks premium, loads super fast, and we are getting great organic leads!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3B1580] border border-[#FFFFFF]/30 flex items-center justify-center font-bold text-[#C9F600]">
                  YM
                </div>
                <div>
                  <span className="block text-sm font-bold text-white">Founder</span>
                  <span className="block text-[10px] font-bold text-[#FFFFFF]/60">You & Me Voyage</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4">
              <a
                href="https://www.youandmevoyage.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9F600] hover:opacity-90 text-[#3B1580] text-sm font-bold transition-all shadow-md group"
              >
                <span>Visit Live Website</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3B1580] hover:bg-[#3B1580]/80 border border-[#FFFFFF]/30 hover:border-[#C9F600] text-[#FFFFFF] hover:text-[#C9F600] text-sm font-bold transition-all group"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <TrackedWaLink
                href="https://wa.me/919080026133?text=Hi%20Joy%20Digital,%20I%20want%20a%20website%20like%20You%20and%20Me%20Voyage." location="portfolio_cta"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3B1580] hover:bg-[#3B1580]/80 border border-[#FFFFFF]/30 hover:border-[#C9F600] text-[#FFFFFF] hover:text-[#C9F600] text-sm font-bold transition-all group"
              >
                <i className="fa-brands fa-whatsapp text-[#C9F600] text-lg group-hover:scale-110 transition-transform" />
                <span>WhatsApp Us</span>
              </TrackedWaLink>
            </div>
          </div>

          {/* RIGHT: Images Grid */}
          <div className="flex flex-col gap-6 reveal-hidden">
            <div className="w-full rounded-2xl overflow-hidden border border-[#FFFFFF]/20 shadow-2xl relative group bg-[#3B1580]">
              <div className="absolute inset-0 bg-[#7C3AED]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
              <Image 
                src="/assets/images/portfolio/you-and-me-voyage-1.webp" 
                alt="You & Me Voyage tour operator website homepage screenshot with itinerary booking" 
                width={800} 
                height={450} 
                loading="lazy"
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700" 
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="w-full rounded-2xl overflow-hidden border border-[#FFFFFF]/20 shadow-lg relative group bg-[#3B1580]">
                <Image 
                  src="/assets/images/portfolio/you-and-me-voyage-2.webp" 
                  alt="You & Me Voyage tour packages list and dynamic safari filter interface" 
                  width={400} 
                  height={300} 
                  loading="lazy"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-500" 
                />
              </div>
              <div className="w-full rounded-2xl overflow-hidden border border-[#FFFFFF]/20 shadow-lg relative group bg-[#3B1580]">
                <Image 
                  src="/assets/images/portfolio/you-and-me-voyage-3.webp" 
                  alt="Detailed day-by-day travel itinerary and WhatsApp booking button screenshot" 
                  width={400} 
                  height={300} 
                  loading="lazy"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-500" 
                />
              </div>
              <div className="w-full rounded-2xl overflow-hidden border border-[#FFFFFF]/20 shadow-lg relative group bg-[#3B1580]">
                <Image 
                  src="/assets/images/portfolio/you-and-me-voyage-4.webp" 
                  alt="Travel blog articles and destination guide archive screenshot" 
                  width={400} 
                  height={300} 
                  loading="lazy"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-500" 
                />
              </div>
              <div className="w-full rounded-2xl overflow-hidden border border-[#FFFFFF]/20 shadow-lg relative group bg-[#3B1580]">
                <Image 
                  src="/assets/images/portfolio/you-and-me-voyage-5.webp" 
                  alt="Interactive contact footer and Google Map integration screenshot" 
                  width={400} 
                  height={300} 
                  loading="lazy"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
