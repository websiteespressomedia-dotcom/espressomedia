import { motion } from "framer-motion";
import FOUNDER_PHOTO from "../assets/komal-karathiya-photo.jpg";

const EASE = [0.16, 1, 0.3, 1];

const LINKEDIN_URL = "https://www.linkedin.com/in/karathiyakomal/";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, delay, ease: EASE },
});

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Founder() {
  return (
    <section id="founder" className="w-full bg-transparent py-12 md:py-24">
      {/* Same grid as the header and hero */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 lg:gap-12 items-start">

        {/* ================= PHONE: heading + profile card (photo beside name) ================= */}
        <div className="md:hidden">
          <motion.p
            {...fadeUp(0)}
            className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#291b03]/60"
          >
            <span aria-hidden="true" className="w-6 h-px bg-[#cca027]" />
            Our CEO &amp; Founder
          </motion.p>
          <motion.h2
            {...fadeUp(0.1)}
            className="mt-3 font-serif text-[#291b03] text-4xl tracking-tight leading-[1.05]"
          >
            Meet <span className="italic text-[#cca027]">Komal</span>
          </motion.h2>

          <motion.div
            {...fadeUp(0.2)}
            className="mt-5 flex items-center gap-4 rounded-2xl bg-white border border-[#cca027]/25 p-3 shadow-[0_12px_32px_rgba(41,27,3,0.07)]"
          >
            <div className="relative w-[104px] flex-shrink-0 aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-b from-[#E0CD94]/50 to-[#E0CD94]/20">
              <img
                src={FOUNDER_PHOTO}
                alt="Komal Karathiya, Founder of The Espresso Media"
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="min-w-0">
              <p className="font-serif text-xl text-[#291b03] tracking-tight leading-tight">Komal Karathiya</p>
              <p className="mt-1 text-[12px] text-[#291b03]/60 leading-snug">Founder, The Espresso Media</p>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#cca027]/40 px-3.5 py-1.5 text-[12px] font-medium text-[#291b03] active:bg-[#cca027] transition-colors duration-300"
              >
                <span className="text-[#0A66C2]">
                  <LinkedInIcon />
                </span>
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        {/* ================= 1. LEFT: who she is ================= */}
        <div className="hidden md:block md:col-span-12 lg:col-span-3 lg:pt-4">
          <motion.p
            {...fadeUp(0)}
            className="flex items-center gap-3 text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#291b03]/60"
          >
            <span aria-hidden="true" className="w-8 h-px bg-[#cca027]" />
            Our CEO &amp; Founder
          </motion.p>

          <motion.h2
            {...fadeUp(0.1)}
            className="mt-5 font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.05]"
          >
            Meet <span className="italic text-[#cca027]">Komal</span>
          </motion.h2>

          <motion.div {...fadeUp(0.2)} className="mt-6 md:mt-8">
            <p className="font-serif text-xl md:text-2xl text-[#291b03] tracking-tight">Komal Karathiya</p>
            <p className="mt-1 text-sm text-[#291b03]/60">Founder, The Espresso Media</p>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#cca027]/40 px-5 py-2.5 text-sm font-medium text-[#291b03] hover:bg-[#cca027] hover:border-[#cca027] transition-colors duration-300"
            >
              <span className="text-[#0A66C2] group-hover:text-[#291b03] transition-colors duration-300">
                <LinkedInIcon />
              </span>
              Connect on LinkedIn
            </a>
          </motion.div>
        </div>

        {/* ================= 2. CENTER: photo ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
          className="hidden md:block md:col-span-5 lg:col-span-4 w-full max-w-[420px] mx-auto"
        >
          <div className="relative">
            {/* offset gold frame behind the photo */}
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4 rounded-[28px] border border-[#cca027]/50" />

            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-gradient-to-b from-[#E0CD94]/50 to-[#E0CD94]/20">
              {FOUNDER_PHOTO ? (
                <img
                  src={FOUNDER_PHOTO}
                  alt="Komal Karathiya, Founder of The Espresso Media"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#291b03]/40">
                  <span className="font-serif italic text-7xl text-[#cca027]/70">KK</span>
                  <span className="mt-3 text-[11px] tracking-[0.2em] uppercase">Photo coming soon</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* ================= 3. RIGHT: her story ================= */}
        <div className="md:col-span-7 lg:col-span-5 lg:pt-4">
          <motion.p
            {...fadeUp(0.2)}
            className="font-serif text-[#291b03] text-[19px] md:text-[28px] leading-[1.4] md:leading-[1.3] tracking-tight"
          >
            Komal Karathiya is the Founder of Espresso Media, a creative growth agency built on the belief that great
            marketing should show up in <span className="italic text-[#cca027]">real results</span>, not just likes and
            views.
          </motion.p>

          <motion.p
            {...fadeUp(0.3)}
            className="mt-4 md:mt-6 text-[#291b03]/70 text-[14px] md:text-[17px] leading-[1.65] md:leading-relaxed"
          >
            Her approach is about understanding a business and turning its goals into marketing that helps reach them.
            Through The Espresso Media, Komal works with growing businesses and established brands to build stronger
            identities, communicate their value, and turn marketing into a meaningful driver of growth. She believes great
            marketing goes beyond visibility; it should build recognition, create trust, and give people a reason to
            choose a brand.
          </motion.p>

          {/* Vision */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-5 md:mt-8 rounded-xl md:rounded-2xl bg-[#E0CD94]/25 border-l-4 border-[#cca027] px-4 py-3.5 md:px-7 md:py-6"
          >
            <p className="text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#b08810]">Her vision</p>
            <p className="mt-1.5 md:mt-2 font-serif text-[#291b03] text-[17px] md:text-2xl leading-snug tracking-tight">
              To build an agency where strategic thinking, creative storytelling, and measurable growth come together.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
