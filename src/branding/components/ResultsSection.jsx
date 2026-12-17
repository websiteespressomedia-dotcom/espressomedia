import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Headline results: shown one at a time, with a longer, slower blink than the hero words.
// `highlight` is the part rendered in the champagne accent.
const HEADLINE_RESULTS = [
  { lead: "Dead stock of 2 years cleared within", highlight: "2 months", tail: "" },
  { lead: "Double walk\u2011ins within", highlight: "30 days", tail: "" },
  { lead: "From only 40% qualified leads to", highlight: "99% qualified leads", tail: "within 30 days" },
];
const RESULT_INTERVAL_MS = 4000; // more duration than the hero blink (1.6s)

// Static client proof
const CLIENT_RESULTS = [
  { client: "GC Tiles Chennai", result: "₹1.5 cr/month in sales" },
  { client: "Shreeji Tiles", result: "99% qualified leads" },
  { client: "GC Tiles Hyderabad", result: "Double walk\u2011ins within 30 days" },
  { client: "Tile Bazaar UK", result: "Ranked top 3 on Google" },
];

const EASE = [0.16, 1, 0.3, 1];

export default function ResultsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % HEADLINE_RESULTS.length),
      RESULT_INTERVAL_MS
    );
    return () => clearInterval(id);
  }, []);

  const current = HEADLINE_RESULTS[index];

  return (
    <section id="results" className="relative z-20 w-full bg-transparent font-sans pb-20 md:pb-28">
      {/* Same grid as the header and hero */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

        {/* ================= FEATURED RESULT (rotating) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE }}
          className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md px-6 py-7 md:px-14 md:py-9 overflow-hidden"
        >
          {/* soft champagne glow */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(224,205,148,0.18)_0%,transparent_70%)]" />

          {/* <p className="flex items-center gap-3 text-white/70 text-[11px] md:text-xs font-medium tracking-[0.25em] uppercase">
            <span aria-hidden="true" className="w-8 md:w-10 h-px bg-[#E0CD94]/70" />
            Results we deliver
          </p> */}

          {/* Fixed height so the box doesn't jump between results */}
          <div className="relative mt-4 md:mt-5 min-h-[3.6em] md:min-h-[2.6em] text-[28px] sm:text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="font-serif font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 max-w-[1000px] text-balance"
              >
                {current.lead}{" "}
                <span className="font-serif italic font-normal text-[#E0CD94] [-webkit-text-fill-color:#E0CD94]">
                  {current.highlight}
                </span>
                {current.tail && ` ${current.tail}`}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ================= CLIENT RESULTS (static) ================= */}
        <div className="mt-6 md:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {CLIENT_RESULTS.map((item, i) => (
            <motion.div
              key={item.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-4 sm:p-6 md:p-7 hover:border-[#E0CD94]/40 transition-colors duration-500"
            >
              <span aria-hidden="true" className="block w-8 h-px bg-[#E0CD94]/70 mb-4 md:mb-5 group-hover:w-14 transition-all duration-500" />
              <p className="text-white/60 text-[10px] md:text-xs font-semibold tracking-[0.15em] md:tracking-[0.2em] uppercase">
                {item.client}
              </p>
              <p className="mt-2 md:mt-3 font-serif text-white text-xl sm:text-2xl md:text-[28px] leading-[1.2] tracking-tight">
                {item.result}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
