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

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash;
      const el = document.querySelector(id);
      if (el) {
        setTimeout(() => {
          const headerEl = document.querySelector("header");
          const headerHeight = headerEl ? headerEl.offsetHeight : 80;
          const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top, behavior: "smooth" });
        }, 200);
      }
    }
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


