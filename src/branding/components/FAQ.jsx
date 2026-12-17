import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, delay, ease: EASE },
});

const FAQS = [
  {
    q: "I tried marketing before and it didn't work. Why would this be different?",
    a: "We are specialising in bringing walk-ins to the showroom. Unlike other agencies, we don't just post reels and boost them — we build predictable systems to generate consistent leads.",
  },
  {
    q: "How long can I expect enquiries?",
    a: "In 30 days, you can expect enquiries to start coming in. For better results, we require a minimum 3 months of commitment.",
  },
  {
    q: "What happens on the call?",
    a: "We review your current marketing and your walk-in follow-up, understand your goals, and show you exactly how we can help.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  const supportsHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  return (
    <div className="w-full bg-transparent py-16 md:py-24">
      {/* Same grid as the header, hero, WhoWeAre, and Founder sections */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

        {/* ================= LEFT: heading ================= */}
        <div className="lg:col-span-5">
          <motion.p
            {...fadeUp(0)}
            className="flex items-center gap-3 text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#291b03]/60"
          >
            <span aria-hidden="true" className="w-8 h-px bg-[#cca027]" />
            FAQ
          </motion.p>

          <motion.h2
            {...fadeUp(0.1)}
            className="mt-5 font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.1]"
          >
            Frequently asked <span className="italic text-[#cca027]">questions</span>
          </motion.h2>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-5 text-[#291b03]/70 text-base md:text-[17px] leading-relaxed max-w-[380px]"
          >
            Everything you need to know before we get on a call.
          </motion.p>
        </div>

        {/* ================= RIGHT: FAQ list ================= */}
        <div className="lg:col-span-7 border-t border-[#cca027]/25">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-answer-${i}`;

            return (
              <motion.div
                key={item.q}
                {...fadeUp(0.1 + i * 0.08)}
                onMouseEnter={() => {
                  if (supportsHover()) setOpenIndex(i);
                }}
                onMouseLeave={() => {
                  if (supportsHover()) setOpenIndex(null);
                }}
                className={`border-b border-[#cca027]/25 transition-colors duration-300 ${
                  isOpen ? "bg-[#E0CD94]/15" : "hover:bg-[#E0CD94]/10"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-6 py-6 md:py-7 px-3 sm:px-4 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                    <span
                      className={`flex-shrink-0 text-xs font-semibold tracking-[0.18em] transition-colors duration-300 ${
                        isOpen ? "text-[#cca027]" : "text-[#b08810]/70 group-hover:text-[#cca027]"
                      }`}
                    >
                      0{i + 1}
                    </span>

                    <span
                      className={`font-serif text-xl sm:text-2xl md:text-[26px] leading-[1.25] tracking-tight transition-colors duration-300 ${
                        isOpen ? "text-[#b08810]" : "text-[#291b03] group-hover:text-[#b08810]"
                      }`}
                    >
                      {item.q}
                    </span>
                  </div>

                  {/* Minimal + / - indicator */}
                  <span
                    aria-hidden="true"
                    className={`flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#cca027] border-[#cca027] text-[#fbf8f3]"
                        : "border-[#cca027]/35 text-[#291b03] group-hover:border-[#cca027] group-hover:text-[#b08810]"
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    >
                      <line x1="2" y1="7" x2="12" y2="7" />
                      <line
                        x1="7"
                        y1="2"
                        x2="7"
                        y2="12"
                        className={`origin-center transition-transform duration-300 ${
                          isOpen ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
                        }`}
                      />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1 pb-7 pl-10 sm:pl-14 pr-4 sm:pr-12">
                        <p className="border-l-2 border-[#cca027]/60 pl-4 sm:pl-5 text-[#291b03]/75 text-base md:text-[17px] leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
