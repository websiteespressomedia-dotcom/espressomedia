import { useEffect } from "react";
import Hero from "../components/Hero.jsx";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import InsightSection from "../components/InsightSection.jsx";
import ResultsSection from "../components/ResultsSection.jsx";
import CaseStudiesSection from "../components/CaseStudiesSection.jsx";
import ReelsSection from "../components/ReelsSection.jsx";
import WhatWeDo from "../components/WhatWeDo.jsx";
import WhoWeAre from "../components/WhoWeAre.jsx";
import Founder from "../components/Founder.jsx";
import FAQ from "../components/FAQ.jsx";
import BookCallContact from "../components/BookCallContact.jsx";

// Other spellings people use in shared links -> the real section id on this page
const SECTION_ALIASES = {
  "case-study": "case-studies",
  casestudy: "case-studies",
  casestudies: "case-studies",
  "case-studys": "case-studies",
  work: "case-studies",
  reel: "reels",
  videos: "reels",
  services: "what-we-do",
  service: "what-we-do",
  whatwedo: "what-we-do",
  about: "who-we-are",
  "about-us": "who-we-are",
  aboutus: "who-we-are",
  whoweare: "who-we-are",
  result: "results",
  faqs: "faq",
  "contact-us": "contact",
  contactus: "contact",
  "book-call": "contact",
  "book-a-call": "contact",
  top: "home",
};

// Turns "#Case-Study", "#case_study", "#case-study/" ... into an element on the page
function findSection(hash) {
  let raw = "";
  try {
    raw = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    raw = hash.replace(/^#/, "");
  }
  if (!raw) return null;
  const exact = document.getElementById(raw);
  if (exact) return exact;
  const key = raw.trim().toLowerCase().replace(/[\s_]+/g, "-").replace(/\/+$/, "");
  return (
    document.getElementById(key) ||
    document.getElementById(SECTION_ALIASES[key] || SECTION_ALIASES[key.replace(/-/g, "")] || "")
  );
}

export default function Home() {
  // Shareable section links: /growth-marketing#case-studies, #reels, #faq, #contact ...
  // On load the page jumps straight to that section (no scrolling needed).
  useEffect(() => {
    const jumpToHash = () => {
      const el = findSection(window.location.hash);
      if (!el) return;
      // show the real id in the address bar (e.g. #case-study -> #case-studies)
      if (window.location.hash.slice(1) !== el.id) {
        history.replaceState(history.state, "", `${window.location.pathname}${window.location.search}#${el.id}`);
      }
      const top = el.getBoundingClientRect().top + window.scrollY;
      // Lenis (smooth scroll) owns the scroll position, so move it through Lenis when it's there
      if (window.lenis) window.lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo(0, top);
    };

    if (!window.location.hash) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    // jump now, then once more after images/fonts have settled the layout
    const t1 = setTimeout(jumpToHash, 50);
    const t2 = setTimeout(jumpToHash, 700);
    window.addEventListener("hashchange", jumpToHash);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("hashchange", jumpToHash);
    };
  }, []);

  return (
    <>
      <div className="relative w-full">
        <AnimatedBackground />
        <Hero />
        <ResultsSection />
        <InsightSection />
      </div>
      <section id="case-studies">
        <CaseStudiesSection />
      </section>
      <ReelsSection />
      <WhatWeDo />
      <WhoWeAre />
      {/* <Founder /> */}
      <section id="faq">
        <FAQ />
      </section>
      <section id="contact">
        <BookCallContact />
      </section>
    </>
  );
}


