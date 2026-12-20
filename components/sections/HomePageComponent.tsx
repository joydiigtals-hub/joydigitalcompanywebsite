
import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import ClientScrollObserver from "@/components/ui/ClientScrollObserver";
import CountUpNumber from "@/components/ui/CountUpNumber";
import TrackedLink from "@/components/ui/TrackedLink";
import TrackedWaLink from "@/components/ui/TrackedWaLink";
import Header from "@/components/layout/Header";
import { Code2, SearchCheck, Target, Smartphone, PanelsTopLeft, Globe, Headset, ArrowRight } from "lucide-react";
import ModernHeroSection from "@/components/sections/ModernHeroSection";
import ServicesMarquee from "@/components/ui/ServicesMarquee";
import IndustrySpecializationSection from "@/components/sections/IndustrySpecializationSection";
import { COUNTRY_LANDING_DATA } from "@/data/countryLandingData";
import type { BlogPostSummary } from "@/lib/blog";
import { SHOW_CASE_STUDY_METRICS } from "@/config/flags";

const DigitalNetworkBackground = dynamic(() => import("@/components/ui/DigitalNetworkBackground"));
const IndustryTabs = dynamic(() => import("@/components/sections/IndustryTabs"));
const ProcessSection = dynamic(() => import("@/components/sections/ProcessSection"));
const PricingSection = dynamic(() => import("@/components/sections/PricingSection"));
const PortfolioSection = dynamic(() => import("@/components/sections/PortfolioSection"));
const WorldwideServiceNetwork = dynamic(() => import("@/components/ui/WorldwideServiceNetwork"));
const Footer = dynamic(() => import("@/components/layout/Footer"));
const LeadForm = dynamic(() => import("@/components/ui/LeadForm"));
const GetQuoteModal = dynamic(() => import("@/components/ui/GetQuoteModal"));
const Accordion = dynamic(() => import("@/components/ui/Accordion"));
const GoogleReviewsWidget = dynamic(() => import("@/components/ui/GoogleReviewsWidget"));

export const HOME_FAQS = [
  {
    question: "How much does a custom website or web application cost?",
    answer: "Our web applications and business portals are quoted transparently based on project scope, starting at $1,200. Enterprise platforms and complex SaaS workflows receive bespoke milestone proposals."
  },
  {
    question: "How long does website development take?",
    answer: "A standard landing page or corporate profile website takes 7 to 14 business days. Complex e-commerce systems, database directories, or custom web portals average 3 to 6 weeks."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, our primary focus is global. We support growing companies, startups, and enterprises in the US, the UK, the UAE, Australia, and worldwide through our remote engineering desk."
  },
  {
    question: "Do you provide SEO services?",
    answer: "Yes. Basic technical onsite SEO (correct title formats, descriptions, clean tag hierarchy, and structured JSON-LD schemas) is pre-configured on all our sites. We also offer dedicated global SEO campaigns and Map pack optimization."
  },
  {
    question: "Do you provide website maintenance?",
    answer: "Yes, we support our clients post-launch. We provide security configurations, hosting setups (Vercel/Netlify), backup schedules, content updates, and continuous speed tuning."
  },
  {
    question: "Can you redesign my existing website?",
    answer: "Absolutely. We migrate slow, legacy templates (like bloated WordPress builds) into high-performance, responsive Next.js storefronts or corporate profiles to increase page speed and capture conversions."
  },
  {
    question: "Do you work with startups?",
    answer: "Yes, startups are a core focus. We help early-stage ventures launch conversion-ready digital pages, configure lead capture fields, and connect trackers to validate their offerings."
  },
  {
    question: "Can you build e-commerce websites?",
    answer: "Yes. We build responsive e-commerce storefronts using Next.js. We integrate checkout funnels, secure payment links, catalog displays, and order management."
  },
  {
    question: "Why choose Joy Digital as your web development and SEO partner?",
    answer: "We build fast, custom Next.js and React websites with built-in admin panels, technical SEO foundations, and conversion-focused design—so you own your code, manage content yourself, and turn visitors into enquiries."
  },
  {
    question: "What is the difference between web design and web development?",
    answer: "Web design focuses on the visual layout, typography, UI/UX structure, and brand aesthetics. Web development involves writing clean, semantic code (Next.js, React) to turn designs into dynamic, fast-loading platforms."
  },
  {
    question: "What is the typical cost of custom web development?",
    answer: "For global clients, custom website development starts from $1,200. In India, projects start from ₹15,000. Final investment depends on scope, pages, and technical integrations. Clear pricing. Your final quote is confirmed after a scope review."
  },
  {
    question: "Which languages and frameworks are best for modern web applications?",
    answer: "JavaScript and TypeScript powered by Next.js and React are currently the best choices due to their unmatched speed, SEO capabilities, and scalability."
  },
  {
    question: "How can businesses capture more global B2B leads?",
    answer: "To secure B2B projects from the US, UK, or UAE, companies should combine technical SEO landing pages, targeted LinkedIn outreach, and fast, responsive website performance to retain visitor trust."
  },
  {
    question: "How do I start a project with Joy Digital?",
    answer: "The easiest way is to fill out our quote form on the homepage, or message us directly on WhatsApp at +91 90800 26133. We will analyze your inputs and present a flat-rate proposal."
  }
];

interface HomePageComponentProps {
  country: string; // "us", "uk", "ae", "in", or "" (Global default)
  latestPosts?: BlogPostSummary[];
}

export default function HomePageComponent({ country, latestPosts }: HomePageComponentProps) {
  const countryLower = (country || "").toLowerCase();
  const localizedData = COUNTRY_LANDING_DATA[countryLower];

  // Dynamic localized copy overrides
  const getHeroContent = () => {
    if (localizedData) {
      return {
        badge: localizedData.hero.badge,
        h1: `${localizedData.hero.headingWordsMain.join(" ")} ${localizedData.hero.headingWordsGradient.join(" ")}`,
        subtitle: localizedData.hero.subtitle,
      };
    }
    switch (country) {
      case "in":
        return {
          badge: "Premium Custom Web & SEO",
          h1: "Websites, SEO & Digital Marketing for Indian Businesses",
          subtitle: "Grow your business online. Joy Digital designs high-speed business sites, Google Maps ranking systems, and lead-generation setups for companies across India.",
        };
      default:
        return {
          badge: "Your Digital Growth Partner",
          h1: "Websites, SEO & Digital Marketing for Businesses Worldwide",
          subtitle: "Joy Digital helps startups, small businesses, and growing companies build professional websites, improve search engine visibility, and generate more customers through digital marketing.",
        };
    }
  };

  const hero = getHeroContent();

  // 2. TRUST / VALUE ITEMS (Purple themed icons)
  const DEFAULT_VALUE_ITEMS = [
    {
      icon: "fa-solid fa-earth-americas text-[#C9F600]",
      title: "Global Service Support",
      description: "Collaborating remotely with startups and corporate teams worldwide, backed by our efficient development base in India."
    },
    {
      icon: "fa-solid fa-tags text-[#C9F600]",
      title: "Transparent Flat Pricing",
      description: country === "in" ? "Get detailed proposals starting from ₹15,000. Clear pricing. Your final quote is confirmed after a scope review." : "Get detailed proposals starting from $1,200 USD. Clear pricing. Your final quote is confirmed after a scope review."
    },
    {
      icon: "fa-solid fa-sliders text-[#C9F600]",
      title: "Custom Tailored Solutions",
      description: "Tailored design and development built around your business goals without relying on rigid, bloated templates."
    },
    {
      icon: "fa-solid fa-comments text-[#C9F600]",
      title: "Direct Specialist Sync",
      description: "No administrative filters. Communicate directly with the system developers and search specialists executing your project."
    },
    {
      icon: "fa-solid fa-bolt text-[#C9F600]",
      title: "Fast Iterative Launching",
      description: "Agile delivery sprints. We launch standard multipage company profiles and lead funnels within 7 to 14 business days."
    },
    {
      icon: "fa-solid fa-headset text-[#C9F600]",
      title: "Long-Term Technical Care",
      description: "Post-launch maintenance covering server deployment, security configurations, index monitoring, and speed tuning."
    }
  ];

  const valueSectionBadge = localizedData?.valueProposition?.badge || "Value Proposition";
  const valueSectionTitle = localizedData?.valueProposition?.title || "Designed for Growing Businesses Worldwide";
  const valueSectionSubtitle = localizedData?.valueProposition?.subtitle || "Transparent processes, specialized technical engineers, and conversion-first workflows.";
  const valueItems = localizedData?.valueProposition?.items || DEFAULT_VALUE_ITEMS;

  const bottleneckSectionBadge = localizedData?.marketBottlenecks?.badge || "Common Bottlenecks";
  const bottleneckSectionTitle = localizedData?.marketBottlenecks?.title || "Is Your Website Actually Generating Leads?";
  const bottleneckSectionSubtitle = localizedData?.marketBottlenecks?.subtitle || "Most websites look decent but fail to achieve actual business results. Here are the core problems holding your online visibility back.";
  const bottleneckItems = localizedData?.marketBottlenecks?.items || [
    {
      icon: "fa-solid fa-eye-slash",
      title: "Low Google Visibility",
      description: "Your site is buried on Page 2 or 3 of Google search results for key buying keywords, causing you to lose traffic to local competitors."
    },
    {
      icon: "fa-solid fa-palette",
      title: "Poor Website Design",
      description: "Outdated layouts or generic agency templates that look unprofessional and fail to establish trust within the first 3 seconds."
    },
    {
      icon: "fa-solid fa-circle-question",
      title: "Low Enquiries",
      description: "Visitors click onto your site, browse around, but leave without filling out forms, sending emails, or making phone calls."
    },
    {
      icon: "fa-brands fa-whatsapp",
      title: "No WhatsApp Conversion",
      description: "Absence of direct WhatsApp click-to-chat widgets makes it difficult for mobile users to quickly ask about your pricing and services."
    },
    {
      icon: "fa-solid fa-gauge-simple",
      title: "Slow Website",
      description: "Bloated page builders take 5+ seconds to load, triggering high bounce rates and causing search engines to devalue your page rank."
    },
    {
      icon: "fa-solid fa-mobile-screen-button",
      title: "Poor Mobile Experience",
      description: "Cluttered mobile layouts, microscopic buttons, and poorly aligned input fields block smartphone users from converting."
    }
  ];

  const currentFaqs = localizedData?.faqs || HOME_FAQS;

  // 3. SERVICES LIST (Focused on Website Development & Admin Panels)
  const SERVICES = [
    {
      icon: "fa-solid fa-sliders text-[#C9F600]",
      title: "Website + Custom Admin Panel",
      description: "Dynamic Next.js websites with a tailored admin dashboard—just like our You & Me Voyage build—so you control packages, blogs, and leads easily.",
      benefits: ["Custom easy-to-use Admin Panel", "Instant WhatsApp & email lead alerts", "Built-in SEO-ready structure"],
      href: "/dynamic-website-development",
      cta: "Explore Admin Panel Websites"
    },
    {
      icon: "fa-solid fa-cubes",
      title: "Custom Website Development",
      description: "Bespoke Next.js and React websites built for high performance, responsive design, and full code ownership.",
      benefits: ["Fast performance & Core Web Vitals", "Clean and secure code architecture", "Full code and IP ownership"],
      href: "/custom-website-development",
      cta: "Explore Custom Web Dev"
    },
    {
      icon: "fa-solid fa-plane-departure text-[#C9F600]",
      title: "Travel & Tour Operator Websites",
      description: "Custom booking portals and high-converting websites specifically designed for Tour Operators, Travel Agencies, and DMCs.",
      benefits: ["Dynamic day-by-day itineraries", "Direct WhatsApp booking", "Tour package Admin CMS"],
      href: "/tour-operator-website-development",
      cta: "Explore Tour Operator Dev"
    },
    {
      icon: "fa-solid fa-laptop-code",
      title: "Business Website Design",
      description: "Clean, responsive user interfaces custom-designed to match your brand identity and convert visitors into enquiries.",
      benefits: ["Mobile-first user flows", "Frictionless navigations", "High-impact layouts"],
      href: "/web-design-services",
      cta: "Explore Web Design"
    },
    {
      icon: "fa-solid fa-arrows-rotate text-[#C9F600]",
      title: "WordPress to Next.js Migration",
      description: "Smooth migration of slow WordPress sites to modern Next.js architecture with full 301 redirect mapping to protect your rankings.",
      benefits: ["Faster loading times", "Careful URL structure preservation", "Zero plugin bloat"],
      href: "/wordpress-to-nextjs-migration",
      cta: "Explore WP Migration"
    },
    {
      icon: "fa-solid fa-cart-shopping",
      title: "E-commerce Development",
      description: "Fast online storefronts engineered to boost product browsing speed, mobile checkout UX, and order enquiries.",
      benefits: ["Speedy catalog browsing", "Secure checkout integrations", "Product management dashboard"],
      href: "/ecommerce-website-development",
      cta: "Explore E-commerce"
    },
    {
      icon: "fa-solid fa-bullseye",
      title: "Landing Page Development",
      description: "Distraction-free campaign landing pages engineered to convert ad clicks and WhatsApp traffic into qualified leads.",
      benefits: ["High conversion layouts", "Frictionless enquiry forms", "Mobile-first speed"],
      href: "/landing-page-development",
      cta: "Explore Landing Page Dev"
    },
    {
      icon: "fa-solid fa-bolt",
      title: "Static Business Websites",
      description: "Pre-rendered websites built with Next.js & React for instant loading, high reliability, and minimal hosting cost.",
      benefits: ["Fast page delivery", "Minimal server maintenance", "Secure and reliable setup"],
      href: "/static-website-development",
      cta: "Explore Static Web Dev"
    }
  ];

  // 5. PORTFOLIO / REAL PROJECTS ONLY
  const PORTFOLIO_PROJECTS = [
    {
      client: "Ganesan Associates",
      industry: "Financial & Insurance Services",
      service: "Website Design, Web Development & Local SEO",
      desc: "A highly-responsive, clean portal built for LIC and Star Health advisors. Features responsive lead submission pipelines, WhatsApp integration, and optimized maps rankings.",
      image: "/assets/images/ganesan-associates.webp",
      link: "https://ganeshmuruganlic.com"
    },
    {
      client: "Chithra Insurance Agent Portal",
      industry: "Insurance Advisory",
      service: "Next.js Web Development & Mobile Optimization",
      desc: "Rebuilt client presence into a clean, mobile-first consultation funnel. Optimized images and static assets to load in under 1.2 seconds, securing over 50 monthly WhatsApp leads.",
      image: "/assets/images/hero-banner.webp",
      link: "https://chithrainsurance.com"
    }
  ];

  // 8. CASE STUDIES (VERIFIED PROBLEM/SOLUTION/RESULT)
  const CASE_STUDIES = [
    {
      slug: "chennai-clinic-leads",
      category: "Local SEO & maps rankings",
      title: "Patient Generation Pipeline Optimization",
      problem: "A clinical setup lacked digital leads due to name address inconsistencies and an unoptimized Maps listing for core queries.",
      solution: "We restructured categories, synched directory records, built schemas, and launched geotagged location pages.",
      result: "Maps pack rankings reached the top 3 spots within 30 days, generating a 240% monthly growth in appointment calls.",
      targetNum: 240,
      metricSuffix: "% Appointment growth"
    },
    {
      slug: "ecommerce-sales-increase",
      category: "Web Development & CRO",
      title: "Headless E-commerce Portal Speed Rebuild",
      problem: "A legacy shop site took over 5.5s to load, creating massive cart abandonment and poor checkouts.",
      solution: "Rebuilt the store using serverless Next.js, optimized images to WebP, and removed heavy scripts.",
      result: "Mobile loading speed dropped under 1.5s, reducing checkout shifts and driving a 40% growth in transactions.",
      targetNum: 40,
      metricSuffix: "% Sales growth"
    },
    {
      slug: "saas-landing-optimization",
      category: "Paid Ads & Landing Design",
      title: "SaaS Product Demo Request Landers",
      problem: "Paid ads campaigns were landing on cluttered multipage headers, leaking prospects and wasting budget.",
      solution: "Engineered single-purpose, fast demo landers featuring prefilled inputs and no external nav headers.",
      result: "Lowered overall client acquisition cost, generating an 180% demo lead signup spike.",
      targetNum: 180,
      metricSuffix: "% Lead signup growth"
    }
  ];

  // 9. TESTIMONIALS (REAL CUSTOMERS)
  const TESTIMONIALS = [
    {
      quote: "Joy Digital optimized our map search visibility. We now rank at the top of Google Maps in our city, and our weekly incoming calls and advisory enquiries have doubled!",
      name: "Ganesh Murugan",
      role: "LIC Financial Advisor",
      company: "Ganesan Associates",
      initials: "GM"
    },
    {
      quote: "We rebuilt our insurance portfolio using their Next.js template. The website loads instantly on mobile networks, and we captured over 50+ policy leads via WhatsApp in the first month.",
      name: "Chithra",
      role: "Star Health Advisor",
      company: "Independent Consultancy",
      initials: "C"
    },
    {
      quote: "Their team combined custom layouts with technical SEO. We now rank for competitive terms in our sector, bringing in continuous qualified sales leads across our target markets.",
      name: "R. Rajesh Kumar",
      role: "Retail Director",
      company: "Rajesh Retail Group",
      initials: "RK"
    }
  ];

  // 11. FAQ LIST (uses HOME_FAQS from top level)

  return (
    <>
      <ClientScrollObserver />
      <Header transparent={true} />
      
      <main className="bg-[#3B1580] text-[#FFFFFF] min-h-screen overflow-hidden">
        
        {/* 1. MODERNIZED INTERNATIONAL HERO SECTION */}
        <ModernHeroSection country={country} />
        
        {/* INFINITE SCROLLING MARQUEE TICKER */}
        <ServicesMarquee />

        {/* FEATURED CLIENT PROOF (You & Me Voyage — Website + Admin Panel) */}
        <PortfolioSection />
        
        {/* 2. INDUSTRY SPECIALIZATION SECTION (MULTI-INDUSTRY TABBED SELECTOR) */}
        <IndustrySpecializationSection />
        
        {/* 3. TRUST / VALUE SECTION WITH SCROLL REVEALS (Soft background alternates) */}
        <section id="value-proposition" className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                {valueSectionBadge}
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                {valueSectionTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-medium">
                {valueSectionSubtitle}
              </p>
            </div>

            {/* Staggered card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {valueItems.map((item, index) => (
                <div 
                  key={index}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className="p-8 bg-[#3B1580] border border-[#FFFFFF]/20 rounded-[24px] shadow-sm hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-start text-left reveal-hidden group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 flex items-center justify-center text-xl mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 text-[#C9F600]">
                    <i className={item.icon} />
                  </div>
                  <h3 className="text-sm font-bold text-[#FFFFFF] mb-3">{item.title}</h3>
                  <p className="text-xs text-[#FFFFFF]/80 leading-relaxed font-medium">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. BUSINESS PROBLEMS SECTION */}
        <section className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                {bottleneckSectionBadge}
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                {bottleneckSectionTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                {bottleneckSectionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bottleneckItems.map((item, index) => (
                <div key={index} className="p-8 bg-[#3B1580] border border-[#FFFFFF]/20 rounded-[24px] shadow-sm hover:shadow-xl hover:border-[#C9F600] transition-all duration-300 flex gap-5 items-start text-left reveal-hidden group">
                  <div className="w-12 h-12 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center text-xl shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                    <i className={item.icon} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#FFFFFF] mb-2">{item.title}</h3>
                    <p className="text-xs text-[#FFFFFF]/80 leading-relaxed font-medium">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#C9F600] text-[#3B1580] hover:opacity-90 font-bold text-xs px-8 py-4 rounded-xl shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                Request a Custom Website Quote
                <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. SERVICES SECTION WITH PREMIUM HOVER STATES */}
        <section className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                Our Core Focus
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                Website Development &amp; Admin Panel Services
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                Fast, custom-coded business websites with built-in SEO foundations, mobile responsiveness, and easy admin control.
              </p>
            </div>

            {/* Staggered Service cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((s, idx) => (
                <article
                  key={idx}
                  style={{ transitionDelay: `${(idx % 4) * 80}ms` }}
                  className="bg-[#3B1580] border border-[#FFFFFF]/20 rounded-[24px] p-7 shadow-sm hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group overflow-hidden relative reveal-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#C9F600] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#3B1580] border border-[#FFFFFF]/20 flex items-center justify-center text-[#C9F600] text-lg mb-5 group-hover:scale-110 group-hover:bg-[#C9F600] group-hover:text-[#3B1580] transition-all duration-300">
                      <i className={s.icon} />
                    </div>
                    <h3 className="text-xs font-bold text-[#FFFFFF] mb-3 uppercase tracking-wider transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-[11px] text-[#FFFFFF]/80 leading-relaxed mb-6 font-medium">
                      {s.description}
                    </p>
                    
                    {/* Benefits list */}
                    <ul className="flex flex-col gap-2.5 mb-6 text-[10px] text-[#FFFFFF]/90 font-medium border-t border-[#FFFFFF]/15 pt-4">
                      {s.benefits.map((b, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <i className="fa-solid fa-circle-check text-[#C9F600] text-[11px]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={s.href}
                    className="text-xs font-bold text-[#C9F600] flex items-center gap-1.5 mt-2 transition-colors hover:underline border-t border-[#FFFFFF]/15 pt-3"
                  >
                    {s.cta} <i className="fa-solid fa-chevron-right text-[9px] group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </article>
              ))}
            </div>

            {/* Regional Metro Quick Links (Only shown for explicit localized metro configs) */}
            {localizedData?.metroFocus && (
              <div className="mt-12 p-6 bg-[#3B1580] border border-[#FFFFFF]/20 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-left">
                <div>
                  <span className="text-xs font-extrabold text-[#FFFFFF] block mb-1">
                    {localizedData.metroFocus.title}
                  </span>
                  <p className="text-[11px] text-[#FFFFFF]/80">
                    {localizedData.metroFocus.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {localizedData.metroFocus.regions.map((reg, regIdx) => (
                    <Link
                      key={`metro-reg-${regIdx}`}
                      href={reg.href}
                      className="inline-flex items-center gap-1.5 bg-[#3B1580] border border-[#FFFFFF]/25 text-[#C9F600] hover:border-[#C9F600] hover:text-[#C9F600] px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
                    >
                      <i className="fa-solid fa-location-dot text-xs" />
                      {reg.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. WHO WE HELP SECTION (Hidden per request) */}
        {/*
        <section className="py-20 bg-[#3B1580] border-b border-[#FFFFFF]/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-14 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                Target Industries
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                Who We Help Globally
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                We craft specialized, fast-loading interfaces for startups and small business sectors across the globe.
              </p>
            </div>

            <IndustryTabs />
          </div>
        </section>
        */}

        {/* FREE ONLINE BUSINESS TOOLS SECTION */}
        




        {/* 6. HOW WE WORK PROCESS WITH AN ANIMATED CONNECTING LINE */}
        <section id="process-section" className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                Process Workflow
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                Our Simple 5-Step Process
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                How we take project parameters from discovery draft into search engine launch.
              </p>
            </div>

            <ProcessSection />
          </div>
        </section>

                {/* 7. WHY CHOOSE JOY DIGITAL SECTION */}
        <section id="why-choose-us" className="cv-auto py-20 lg:py-24 bg-[#3B1580] border-b border-[#FFFFFF]/15 relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#C9F600] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#C9F600] animate-pulse" />
                The Joy Digital Advantage
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FFFFFF] tracking-tight mb-4">
                Why Choose Joy Digital?
              </h2>
              <p className="text-sm sm:text-base text-[#FFFFFF]/80 leading-relaxed font-normal">
                We build websites that combine thoughtful design, modern technology, and SEO-friendly foundations to help businesses strengthen their online presence, attract relevant visitors, and generate valuable customer enquiries.
              </p>
            </div>

            {/* Seven Core Benefits (Balanced 4 + 3 Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 text-left">
              
              {/* Benefit 1: Custom-Built Websites */}
              <div 
                style={{ transitionDelay: "0ms" }}
                className="lg:col-span-3 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <Code2 className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Custom-Built Websites
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    Get a website designed around your business goals, brand identity, target audience, and specific requirements. We focus on creating{" "}
                    <Link href="/custom-website-development" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      professional digital experiences
                    </Link>{" "}
                    rather than relying on generic designs.
                  </p>
                </div>
              </div>

              {/* Benefit 2: SEO-Friendly Development */}
              <div 
                style={{ transitionDelay: "80ms" }}
                className="lg:col-span-3 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <SearchCheck className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    SEO-Friendly Development
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    We build websites with search engine-friendly structures, relevant metadata, clean page organization, and{" "}
                    <Link href="/seo-services" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      technical SEO foundations
                    </Link>{" "}
                    to help search engines understand your content.
                  </p>
                </div>
              </div>

              {/* Benefit 3: Designed to Generate Quality Leads */}
              <div 
                style={{ transitionDelay: "160ms" }}
                className="lg:col-span-3 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <Target className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Designed to Generate Quality Leads
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    We create conversion-focused websites with clear calls to action, enquiry forms, WhatsApp integration, and user-friendly layouts to help businesses attract relevant visitors and turn them into potential customers.
                  </p>
                </div>
              </div>

              {/* Benefit 4: Mobile-First Experience */}
              <div 
                style={{ transitionDelay: "240ms" }}
                className="lg:col-span-3 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <Smartphone className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Mobile-First Experience
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    Our{" "}
                    <Link href="/web-design-services" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      responsive website designs
                    </Link>{" "}
                    provide a smooth browsing experience across mobile phones, tablets, laptops, and desktop devices.
                  </p>
                </div>
              </div>

              {/* Benefit 5: Dynamic Websites and CMS Solutions */}
              <div 
                style={{ transitionDelay: "320ms" }}
                className="lg:col-span-4 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <PanelsTopLeft className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Dynamic Websites and CMS Solutions
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    We develop{" "}
                    <Link href="/dynamic-website-development" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      dynamic websites
                    </Link>{" "}
                    and content management solutions that help businesses manage website content, publish blogs, update information, and expand their online presence as their needs grow.
                  </p>
                </div>
              </div>

              {/* Benefit 6: Solutions for Indian and Global Businesses */}
              <div 
                style={{ transitionDelay: "400ms" }}
                className="lg:col-span-4 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <Globe className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Solutions for Indian and Global Businesses
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    We work towards serving businesses across different industries and markets, including{" "}
                    <Link href="/travel-website-development" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      tourism
                    </Link>
                    ,{" "}
                    <Link href="/website-for-manufacturing-companies" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      manufacturing
                    </Link>
                    ,{" "}
                    <Link href="/website-for-export-and-import" className="text-[#C9F600] font-medium hover:underline transition-colors">
                      export businesses
                    </Link>
                    , and other growing companies looking for a professional online presence.
                  </p>
                </div>
              </div>

              {/* Benefit 7: Ongoing Website Support */}
              <div 
                style={{ transitionDelay: "480ms" }}
                className="md:col-span-2 lg:col-span-4 bg-[#3B1580] border border-[#FFFFFF]/20 p-6 sm:p-7 rounded-[24px] shadow-xs hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group reveal-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#3B1580] border border-[#FFFFFF]/20 text-[#C9F600] flex items-center justify-center mb-5 shrink-0 group-hover:scale-105 group-hover:border-[#C9F600] group-hover:bg-[#C9F600]/15 transition-all duration-300">
                    <Headset className="w-5 h-5 text-[#C9F600]" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#FFFFFF] mb-2.5 tracking-tight group-hover:text-[#C9F600] transition-colors">
                    Ongoing Website Support
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFFFFF]/80 leading-relaxed font-normal">
                    We help businesses maintain and improve their websites through content updates, technical improvements, troubleshooting, and maintenance based on the agreed project scope.
                  </p>
                </div>
              </div>

            </div>

            {/* Call-to-Action Card */}
            <div className="mt-14 sm:mt-16 bg-[#3B1580] border border-[#FFFFFF]/25 rounded-[28px] p-8 sm:p-12 shadow-xl text-center max-w-4xl mx-auto relative overflow-hidden reveal-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#C9F600]" />
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] tracking-tight mb-3">
                Ready to Build a Website That Grows Your Business?
              </h3>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
                Tell us about your business goals, and let&apos;s explore the right website solution for your needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C9F600] hover:opacity-90 text-[#3B1580] font-extrabold text-sm transition-all shadow-md hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <TrackedWaLink
                  href="https://wa.me/919080026133?text=Hi%20Joy%20Digital,%20I%27d%20like%20to%20get%20a%20free%20quote%20for%20a%20website."
                  location="homepage_mid_cta"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3B1580] hover:bg-[#3B1580]/80 border border-[#FFFFFF]/30 hover:border-[#C9F600] text-[#FFFFFF] hover:text-[#C9F600] font-extrabold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <i className="fa-brands fa-whatsapp text-base" />
                  <span>WhatsApp Us</span>
                </TrackedWaLink>
              </div>
            </div>

          </div>
        </section>

        {/* 8. GLOBAL CONNECTIONS NETWORK WIDGET (Deep Dark background #0D0B18) (Hidden per request) */}
        {/*
        <section className="py-20 bg-[#0D0B18] border-b border-[#231C3D] text-white relative">
          <div className="max-w-7xl mx-auto px-6">
            <WorldwideServiceNetwork />
          </div>
        </section>
        */}

        {/* PortfolioSection moved up right under hero for immediate proof */}

        {/* 9. CASE STUDIES WITH COUNT-UP NUMERICAL COUNTERS */}
        {SHOW_CASE_STUDY_METRICS && (
          <section id="case-studies" className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
                <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                  Verified Outcomes
                </span>
                <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                  Real Problems. Real Solutions. Real Results.
                </h2>
                <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                  Technical diagnostics and outcomes from genuine client partnerships. No manufactured stats.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CASE_STUDIES.map((study, idx) => (
                  <div 
                    key={idx}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                    className="bg-[#3B1580] border border-[#FFFFFF]/20 rounded-[24px] p-8 flex flex-col justify-between text-left hover:shadow-xl hover:border-[#C9F600] transition-all duration-300 reveal-hidden group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <span className="text-[10px] font-extrabold text-[#C9F600] uppercase tracking-wider bg-[#3B1580] border border-[#FFFFFF]/25 px-3 py-1 rounded-full">
                          {study.category}
                        </span>
                        <span className="text-sm font-black text-[#C9F600] flex items-center gap-1">
                          <i className="fa-solid fa-arrow-trend-up text-xs animate-bounce" />
                          <CountUpNumber target={study.targetNum} suffix="%" />
                        </span>
                      </div>

                      <h3 className="text-base font-black text-[#FFFFFF] mb-4 leading-tight group-hover:text-[#C9F600] transition-colors">
                        {study.title}
                      </h3>
                      
                      <div className="flex flex-col gap-4 text-xs font-medium text-[#FFFFFF]/80">
                        <p>
                          <strong className="text-[#FFFFFF] block mb-1">Challenge:</strong> {study.problem}
                        </p>
                        <p>
                          <strong className="text-[#FFFFFF] block mb-1">Execution:</strong> {study.solution}
                        </p>
                        <p>
                          <strong className="text-[#C9F600] block mb-1">Result:</strong> {study.result}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-[#FFFFFF]/20">
                      <Link
                        href={`/case-studies`}
                        className="text-xs font-bold text-[#C9F600] hover:underline flex items-center gap-1.5 group/case"
                      >
                        Read Case Narrative <i className="fa-solid fa-chevron-right text-[8px] group-hover/case:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 10. GOOGLE REVIEWS WIDGET */}
        <section className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                Client Feedback
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                Real customer feedback and 5-star ratings from business owners and founders.
              </p>
            </div>

            {/* Elfsight Google Reviews Live Slider */}
            <div className="w-full">
              <GoogleReviewsWidget />
            </div>
          </div>
        </section>

        {/* 11. PRICING SECTION */}
        <section className="cv-auto py-20 bg-[#3B1580] border-b border-[#FFFFFF]/15">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                Tailored Packages
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                Website Development Packages
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                Engineered for speed, brand authority, and consistent lead generation. Clear pricing confirmed after scope review.
              </p>
            </div>

            <PricingSection country={country} />
            
            <p className="text-[10px] text-[#FFFFFF]/70 font-medium uppercase tracking-wider text-center mt-8">
              Need a custom layout or dedicated corporate contract? <a href="https://wa.me/919080026133" className="text-[#C9F600] underline hover:underline">WhatsApp Us</a>.
            </p>
          </div>
        </section>

        {/* Free Online Business Tools section hidden from Homepage to keep focus on Website Development */}

        {/* 11.5 LATEST BLOG POSTS (Only rendered when posts exist) */}
        {latestPosts && latestPosts.length > 0 && (
          <section className="cv-auto py-20 bg-[#3B1580] border-t border-[#FFFFFF]/15">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal-hidden">
                <div>
                  <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                    Latest Insights & Guides
                  </span>
                  <h2 className="text-3xl font-extrabold text-[#FFFFFF]">
                    Website Development &amp; Growth Guides
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#C9F600] hover:underline"
                >
                  View All Articles &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {latestPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="p-6 bg-[#3B1580] border border-[#FFFFFF]/20 rounded-[24px] shadow-sm hover:shadow-xl hover:border-[#C9F600] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#C9F600] uppercase tracking-wider block mb-2">
                        {post.category}
                      </span>
                      <h3 className="text-base font-bold text-[#FFFFFF] mb-2 hover:text-[#C9F600] transition-colors line-clamp-2">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="text-xs text-[#FFFFFF]/80 line-clamp-3 mb-4 font-normal">
                        {post.metaDescription || post.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#FFFFFF]/15 flex items-center justify-between text-[11px] text-[#FFFFFF]/60">
                      <span>{post.date}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-[#C9F600] font-bold hover:underline"
                      >
                        Read Article &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 12. FAQ SECTION */}
        <section className="cv-auto py-20 bg-[#3B1580] border-t border-[#FFFFFF]/15">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-hidden">
              <span className="text-xs font-bold text-[#C9F600] uppercase tracking-widest block mb-3">
                FAQ
              </span>
              <h2 className="text-3xl font-extrabold text-[#FFFFFF] mb-4">
                {countryLower ? `Frequently Asked Questions (${countryLower.toUpperCase()} Market)` : "Frequently Asked Questions"}
              </h2>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 font-semibold">
                {countryLower
                  ? `Quick answers regarding ${countryLower.toUpperCase()} timezone coordination, pricing currencies, compliance, and Next.js delivery.`
                  : "Quick answers regarding site pricing plans, delivery timelines, maps optimizations, and global services."}
              </p>
            </div>

            <div className="max-w-3xl mx-auto text-left reveal-hidden">
              <Accordion items={currentFaqs} />
            </div>
          </div>
        </section>

        {/* 13. FINAL CTA WITH MICRO INTERACTIONS (Deep Dark Purple gradient) */}
        <section className="cv-auto relative py-20 bg-[#3B1580] border-t border-[#FFFFFF]/20 overflow-hidden text-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.015] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9F600]/10 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-6 relative z-10 max-w-3xl mx-auto flex flex-col items-center reveal-hidden">
            <span className="inline-block bg-[#C9F600]/15 text-[#C9F600] font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full border border-[#C9F600]/30 mb-6">
              Start Scaling Today
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-5 leading-tight">
              Ready to Launch a Custom Website + Admin Panel?
            </h2>
            <p className="text-sm md:text-base text-[#FFFFFF]/80 max-w-xl mx-auto mb-10 leading-relaxed font-normal">
              Let&apos;s build a fast, mobile-ready business website you can manage effortlessly—just like You &amp; Me Voyage.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
              <TrackedLink
                href="/contact"
                eventName="Get a Free Quote - Final"
                className="w-full sm:w-auto bg-[#C9F600] hover:opacity-90 hover:scale-[1.025] hover:shadow-lg transition-all text-[#3B1580] font-bold text-xs px-8 py-4 rounded-xl shadow-md flex items-center justify-center gap-1.5 group"
              >
                Get a Free Quote
                <i className="fa-solid fa-arrow-right group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </TrackedLink>
              
              <TrackedWaLink
                href="https://wa.me/919080026133?text=Hi%20Joy%20Digital,%20I%20need%20a%20website%20for%20my%20business.%20I%20would%20like%20to%20know%20the%20pricing%20and%20process."
                location="final_cta"
                className="w-full sm:w-auto bg-[#3B1580] hover:bg-[#3B1580]/80 border border-[#FFFFFF]/30 hover:border-[#C9F600] text-[#FFFFFF] hover:text-[#C9F600] hover:scale-[1.025] hover:shadow-lg transition-all font-bold text-xs px-8 py-4 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <i className="fa-brands fa-whatsapp text-lg animate-pulse" />
                WhatsApp Us
              </TrackedWaLink>
            </div>
          </div>
        </section>

      </main>

      {/* 14. FOOTER */}
      <Footer />
    </>
  );
}
