import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, delay, ease: EASE },
});

// Small location facts shown under the heading
const FACTS = [
  { label: "Rooted in", value: "Morbi", note: "The heart of India's tile industry" },
  { label: "Head office", value: "Ahmedabad", note: "Gujarat, India" },
];

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full bg-transparent py-12 md:py-24">
      {/* Same grid as the header and hero */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 lg:gap-16">

        {/* ================= LEFT: heading + where we are ================= */}
        <div className="lg:col-span-5">
          <motion.h2
            {...fadeUp(0)}
            className="font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.1]"
          >
            Who we <span className="italic text-[#cca027]">are</span>
          </motion.h2>

          <div className="mt-5 md:mt-12 grid grid-cols-2 gap-2.5 md:block md:border-t md:border-[#cca027]/25">
            {FACTS.map((f, i) => (
              <motion.div
                key={f.label}
                {...fadeUp(0.15 + i * 0.1)}
                className="flex flex-col md:flex-row items-start gap-2.5 md:gap-4 rounded-xl md:rounded-none bg-white md:bg-transparent border border-[#cca027]/20 md:border-0 md:border-b md:border-[#cca027]/25 p-3.5 md:px-0 md:py-5"
              >
                <span className="md:mt-1 flex h-7 w-7 md:h-9 md:w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E0CD94]/35 text-[#b08810]">
                  <PinIcon />
                </span>
                <div className="min-w-0">
                  <p className="text-[9.5px] md:text-[11px] font-semibold tracking-[0.16em] md:tracking-[0.2em] uppercase text-[#291b03]/50">{f.label}</p>
                  <p className="mt-1 font-serif text-xl md:text-3xl text-[#291b03] tracking-tight leading-none">{f.value}</p>
                  <p className="mt-1 md:mt-1.5 text-[11.5px] md:text-sm leading-snug text-[#291b03]/60">{f.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT: the story ================= */}
        <div className="lg:col-span-7 pt-1 lg:pt-3">
          {/* Lead paragraph */}
          <motion.p
            {...fadeUp(0.1)}
            className="font-serif text-[#291b03] text-[19px] md:text-[32px] leading-[1.4] md:leading-[1.3] tracking-tight"
          >
            The Espresso Media is a creative growth marketing agency rooted in{" "}
            <span className="italic text-[#cca027]">Morbi, the heart of India&apos;s tile industry</span>, with its head
            office in Ahmedabad, Gujarat. We work closely with tile brands and showrooms, helping them build stronger
            brand recognition, attract more customers, and turn marketing into measurable business growth.
          </motion.p>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 md:mt-8 text-[#291b03]/70 text-[14px] md:text-lg leading-[1.65] md:leading-relaxed max-w-[680px]"
          >
            We understand this industry beyond marketing. We know how customers choose tiles, how architects and builders
            influence buying decisions, and why even a showroom with exceptional products can struggle to bring in
            consistent footfall.
          </motion.p>

          {/* Closing statement */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-5 md:mt-10 rounded-xl md:rounded-2xl bg-[#E0CD94]/25 border-l-4 border-[#cca027] px-4 py-3.5 md:px-8 md:py-6 max-w-[680px]"
          >
            <p className="text-[#291b03] text-[14px] md:text-lg leading-[1.6] md:leading-relaxed">
              Our work speaks through the businesses we&apos;ve helped grow. Every result featured on this page comes from
              a real showroom and work we&apos;ve actually done.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
