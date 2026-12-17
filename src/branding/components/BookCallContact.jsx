import { motion as Motion } from "framer-motion";
import BookCallForm, { WHATSAPP_URL, WhatsAppIcon } from "./BookCallForm.jsx";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.85, delay, ease: EASE },
});

export default function BookCallContact() {
  return (
    <div className="w-full bg-transparent py-16 sm:py-20 md:py-24">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div>
          {/* ================= HEADER ================= */}
          <div className="text-center max-w-xl mx-auto">
            <Motion.p
              {...fadeUp(0)}
              className="inline-flex items-center gap-2.5 text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#291b03]/60"
            >
              <span aria-hidden="true" className="w-6 h-px bg-[#cca027]" />
              Contact
              <span aria-hidden="true" className="w-6 h-px bg-[#cca027]" />
            </Motion.p>

            <Motion.h2
              {...fadeUp(0.08)}
              className="mt-4 font-serif text-[#291b03] text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.08]"
            >
              Ready for a busier{" "}
              <span className="italic text-[#cca027]">showroom?</span>
            </Motion.h2>

            <Motion.p
              {...fadeUp(0.16)}
              className="mt-4 text-[#291b03]/70 text-sm sm:text-base leading-relaxed"
            >
              Book a call on a day that suits you, or just message us.
            </Motion.p>
          </div>

          {/* ================= WHITE CARD ================= */}
          <Motion.div
            {...fadeUp(0.22)}
            className="max-w-[520px] mx-auto mt-10 rounded-[24px] bg-white border border-[#cca027]/25 p-5 sm:p-9 shadow-[0_20px_55px_rgba(41,27,3,0.08)] text-[#291b03]"
          >
            <BookCallForm idPrefix="contact" />
          </Motion.div>

          {/* ================= OR / WHATSAPP CTA ================= */}
          <Motion.div
            {...fadeUp(0.28)}
            className="max-w-[520px] mx-auto mt-6 text-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="flex-1 h-px bg-[#291b03]/15" />
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#291b03]/50">
                OR
              </span>
              <span aria-hidden="true" className="flex-1 h-px bg-[#291b03]/15" />
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl bg-[#22c55e] hover:bg-[#1db954] active:scale-[0.99] text-[#052e16] font-bold py-4 px-6 text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2.5 shadow-[0_8px_24px_rgba(34,197,94,0.22)]"
            >
              <WhatsAppIcon />
              WhatsApp us instead
            </a>
          </Motion.div>
        </div>
      </div>
    </div>
  );
}
