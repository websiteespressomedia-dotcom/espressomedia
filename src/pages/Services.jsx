import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "../data/services";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const shortNames = {
  "content-strategy-and-marketing": "STRATEGY",
  "branding-and-creative-solutions": "CREATIVE & DESIGN",
  "commercial-production": "PRODUCTION",
  "web-development": "DEVELOPMENT",
  "ai-automation": "AI AUTOMATION"
};

export default function Services() {
  const [activeSection, setActiveSection] = useState(services[0].slug);
  const [openAccordions, setOpenAccordions] = useState({});
  const containerRef = useRef(null);
  
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash;
      const slug = id.replace('#section-', '');
      if (services.find(s => s.slug === slug)) {
        setActiveSection(slug);
      }
      setTimeout(() => {
        const el = document.querySelector(id);
        if (el) {
          const offset = 120;
          const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 300);
    } else {
      window.scrollTo(0, 0);
    }

    let ctx = gsap.context(() => {
      services.forEach((service) => {
        ScrollTrigger.create({
          trigger: `#section-${service.slug}`,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) {
              setActiveSection(service.slug);
            }
          }
        });
      });
    }, containerRef);

    const initialAccordions = {};
    setOpenAccordions(initialAccordions);

    return () => {
      ctx.revert();
    };
  }, []);

  const toggleAccordion = (slug, index) => {
    setOpenAccordions(prev => ({
      ...prev,
      [`${slug}-${index}`]: !prev[`${slug}-${index}`]
    }));
  };

  const activeService = services.find(s => s.slug === activeSection) || services[0];

  const scrollToSection = (slug) => {
    const el = document.getElementById(`section-${slug}`);
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="w-full min-h-screen font-gothic relative pb-32">
      
      {/* Hero Section */}
      <section className="relative w-full pt-40 pb-20 px-6 lg:px-20 overflow-hidden min-h-[70vh] flex flex-col justify-center">

        <div className="relative z-10 w-full">
          <h1 className="font-serif leading-[0.9] tracking-tight mb-24 text-white" style={{ fontSize: 'clamp(4rem, 8vw, 10rem)' }}>
            All the ways we <br />
            <span className="italic pr-8 bg-gradient-to-r from-[#8a563a] via-[#B8734E] to-[#8a563a] bg-clip-text text-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_auto]">move brands</span>
          </h1>

          <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24 border-t pt-10" style={{ borderColor: 'rgba(184, 115, 78, 0.2)' }}>
            <div className="w-full lg:w-[35%]">
              <p className="text-sm font-semibold tracking-widest uppercase text-gray-400">
                What we do
              </p>
            </div>
            <div className="w-full lg:w-[65%]">
              <p className="text-2xl md:text-3xl lg:text-4xl font-light max-w-3xl leading-relaxed text-gray-300">
                Strategy sets the direction, design gives it form and development makes it real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Split Layout */}
      <section className="relative w-full px-6 lg:px-20 flex flex-col lg:flex-row items-start gap-16 lg:gap-24 pt-20">
        
        {/* Left Column: Sticky Navigation & Image */}
        <div className="w-full lg:w-[35%] lg:sticky top-32 flex flex-col gap-12 z-20">
          
          {/* Navigation List */}
          <nav className="flex flex-col gap-5">
            {services.map((service) => {
              const isActive = activeSection === service.slug;
              return (
                <button
                  key={service.slug}
                  onClick={() => scrollToSection(service.slug)}
                  className="flex items-center gap-4 text-left group"
                >
                  <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-300`} style={{ backgroundColor: isActive ? '#B8734E' : 'transparent' }}></span>
                  <span className={`text-xs md:text-sm tracking-[0.2em] uppercase transition-all duration-300 ${isActive ? 'font-bold text-white' : 'font-medium text-gray-500'}`}>
                    {shortNames[service.slug] || service.title}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Dynamic Image Card */}
          <div className="relative w-[280px] h-[220px] rounded-[32px] overflow-hidden shadow-xl mt-4 border border-[#B8734E]/20" style={{ backgroundColor: '#1A1816' }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService.slug}
                src={activeService.image || activeService.icon}
                alt={activeService.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={`absolute inset-0 w-full h-full ${activeService.image ? 'object-cover opacity-80' : 'object-contain p-8 opacity-50'}`}
              />
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column: Scrollable Sections */}
        <div className="w-full lg:w-[65%] flex flex-col gap-32">
          {services.map((service) => (
            <div key={service.slug} id={`section-${service.slug}`} className="scroll-mt-32">
              
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6 text-white">
                {service.title}
              </h2>
              
              <p className="text-lg font-light mb-16 max-w-xl text-gray-300">
                {service.description}
              </p>

              {/* Accordion List */}
              <div className="flex flex-col border-t" style={{ borderColor: '#333' }}>
                {service.subItems && service.subItems.map((item, index) => {
                  const isOpen = openAccordions[`${service.slug}-${index}`];
                  
                  return (
                    <div 
                      key={index} 
                      className="border-b"
                      style={{ borderColor: '#333' }}
                      onMouseEnter={() => setOpenAccordions(prev => ({ ...prev, [`${service.slug}-${index}`]: true }))}
                      onMouseLeave={() => setOpenAccordions(prev => ({ ...prev, [`${service.slug}-${index}`]: false }))}
                    >
                      <button
                        onClick={() => toggleAccordion(service.slug, index)}
                        className={`w-full py-6 flex items-center justify-between text-left transition-colors duration-300 ${isOpen ? 'px-6 rounded-t-xl mt-2' : 'px-2'}`}
                        style={isOpen ? { backgroundColor: '#151311' } : {}}
                      >
                        <span className={`text-sm tracking-[0.15em] uppercase font-bold transition-colors ${isOpen ? 'text-[#B8734E]' : 'text-gray-200'}`}>
                          {item.name}
                        </span>
                        <span className={`text-lg font-light transition-transform duration-300 ${isOpen ? 'text-[#B8734E]' : 'text-transparent'}`}>
                          {isOpen ? '→' : ''}
                        </span>
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="overflow-hidden rounded-b-xl mb-2"
                            style={{ backgroundColor: '#151311' }}
                          >
                            <p className="text-sm md:text-base leading-relaxed px-6 pb-8 pt-2 text-gray-300">
                              {item.desc}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
