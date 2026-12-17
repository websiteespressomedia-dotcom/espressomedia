import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import BookCallForm, { WHATSAPP_URL, WhatsAppIcon } from "./BookCallForm.jsx";

const BLINK_WORDS = ["Qualified Enquiries", "Showroom walk-ins", "Sales"];
const BLINK_INTERVAL_MS = 1600; // short cycle: quick blink between words

const EASE = [0.16, 1, 0.3, 1];

// Phone/tablet "Book a free call" button: jumps to the form in the Contact section.
const goToContact = (e) => {
  const el = document.getElementById("contact");
  if (!el) return;
  e.preventDefault();
  if (window.lenis) window.lenis.scrollTo(el, { offset: -10 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  // Blink through the outcome words
  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % BLINK_WORDS.length),
      BLINK_INTERVAL_MS
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div
      id="home"
      className="min-h-[100svh] w-full bg-transparent relative overflow-hidden font-sans flex flex-col justify-center pt-28 md:pt-32 pb-14 md:pb-20"
    >
      {/* Same width and side padding as the header, so everything shares one grid */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* ================= LEFT: STATEMENT + PROPOSITION ================= */}
          <div className="lg:col-span-7 flex flex-col items-start min-w-0">
            {/* Audience line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
              className="flex items-center gap-3 text-white/80 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase"
            >
              For Tile &amp; Marble Showrooms who want more
            </motion.p>

            {/* Blinking outcomes: Qualified Enquiries / Showroom walk-ins / Sales */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="relative mt-4 md:mt-6 w-full h-[1.2em] font-serif italic font-normal text-[44px] sm:text-[58px] md:text-[72px] lg:text-[56px] xl:text-[76px] leading-[1.1] tracking-wide"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={BLINK_WORDS[wordIndex]}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="absolute left-0 top-0 whitespace-nowrap text-[#E0CD94] drop-shadow-[0_0_15px_rgba(224,205,148,0.4)]"
                >
                  {BLINK_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Divider: separates statement from proposition */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
              className="origin-left h-px w-full bg-gradient-to-r from-white/30 via-white/15 to-white/0 mt-8 md:mt-10"
            />

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="mt-8 md:mt-10 font-serif font-medium text-[32px] leading-[1.1] sm:text-[40px] md:text-[48px] lg:text-[44px] xl:text-[52px] tracking-tight text-balance drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 pb-1"
            >
              Growth partners for tile &amp; marble showrooms
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: EASE }}
              className="mt-4 md:mt-5 text-white/80 text-base md:text-lg xl:text-xl max-w-[560px] font-light leading-relaxed text-balance"
            >
              Double your walk-ins and turn slow-moving stock into sales without depending on referrals or wasting money on boosted posts.
            </motion.p>

            {/* Phone & tablet: short call to action instead of the full form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
              className="lg:hidden mt-8 w-full sm:w-auto"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={goToContact}
                  className="relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E0CD94] hover:bg-[#ecdcaa] active:scale-[0.99] text-[#291b03] font-semibold text-[15px] px-7 py-4 shadow-[0_10px_30px_rgba(224,205,148,0.25)] transition-all duration-300"
                >
                  Book a free call
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 hover:border-[#E0CD94] hover:text-[#E0CD94] text-white font-medium text-[15px] px-7 py-4 transition-colors duration-300"
                >
                  <WhatsAppIcon size={18} />
                  WhatsApp us
                </a>
              </div>
              <p className="mt-4 flex items-center justify-center sm:justify-start gap-2 text-xs text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                15 min free call · No obligation · Reply within 24 hours
              </p>
            </motion.div>
          </div>

          {/* ================= RIGHT: BOOK A CALL FORM ================= */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            className="hidden lg:block lg:col-span-5 w-full max-w-[480px] mx-auto lg:mr-0"
          >
            <div className="rounded-[24px] bg-white border border-[#E0CD94]/40 p-6 sm:p-7 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-[#291b03]">
              <BookCallForm idPrefix="hero" compact />
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 text-sm text-white/75 hover:text-[#E0CD94] transition-colors duration-300"
            >
              <WhatsAppIcon size={16} />
              Prefer WhatsApp? <span className="underline underline-offset-4">Message us</span>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
