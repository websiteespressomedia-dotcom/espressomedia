import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// "What we do": an inverted pyramid (funnel). Each layer is a trapezoid whose bottom
// edge is as wide as the next layer's top edge. Widths are % of the funnel width.
// `bg`: light champagne that gets a little richer layer by layer, leading into the gold result.
const LAYERS = [
  {
    title: "Strategy",
    text: "We study your market and your competition first, so every move is planned before anything goes live.",
    top: 100, bottom: 100, bg: "bg-[#E0CD94]/25",
  },
  {
    title: "Awareness",
    text: "Make people aware of your brand, so the right people in your city know your showroom exists.",
    top: 100, bottom: 90, bg: "bg-[#E0CD94]/35",
  },
  {
    title: "Reach",
    text: "Reach a broader market of home owners, builders and architects, the people who decide where tiles are bought.",
    top: 90, bottom: 80, bg: "bg-[#E0CD94]/45",
  },
  {
    title: "Lead generation",
    text: "Generate leads from people who are already actively looking for your products.",
    top: 80, bottom: 70, bg: "bg-[#E0CD94]/60",
  },
  {
    title: "Automation",
    text: "Once enquiries start coming in, we build an automation system to manage the growing number of enquiries easily, so no lead gets missed.",
    top: 70, bottom: 58, bg: "bg-[#E0CD94]/80",
  },
];

const EASE = [0.16, 1, 0.3, 1];
const STEP = 0.22; // delay between layers

// Phones get a vertical step list instead of the funnel (a funnel is too narrow for the text there).
const PHONE_QUERY = "(max-width: 639px)";
function useIsPhone() {
  const [isPhone, setIsPhone] = useState(
    () => typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const onChange = (e) => setIsPhone(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isPhone;
}

function Layer({ layer }) {
  const { top, bottom, bg, title, text } = layer;
  // Slant on each side, as a % of this layer's own width
  const inset = ((top - bottom) / 2 / top) * 100;
  const shape =
    inset > 0
      ? `polygon(0 0, 100% 0, ${100 - inset}% 100%, ${inset}% 100%)`
      : undefined;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: -30, scaleX: 0.92 },
        show: {
          opacity: 1,
          y: 0,
          scaleX: 1,
          transition: { duration: 0.8, ease: EASE },
        },
      }}
      style={{ width: `${top}%`, clipPath: shape }}
      className={`mx-auto ${bg} ${inset === 0 ? "rounded-xl" : ""}`}
    >
      {/* keep the text clear of the slanted sides */}
      <div
        className="py-3.5 md:py-4 text-center"
        style={{ paddingLeft: `calc(${inset}% + 16px)`, paddingRight: `calc(${inset}% + 16px)` }}
      >
        <h3 className="font-serif text-lg md:text-xl tracking-tight text-[#291b03]">{title}</h3>
        <p className="mt-1 text-xs md:text-sm leading-relaxed max-w-[480px] mx-auto text-[#291b03]/70">{text}</p>
      </div>
    </motion.div>
  );
}

// Phone: the same inverted pyramid, but each layer carries only its number and name
// (so nothing is squeezed). The selected layer turns gold and its text shows in the card
// under the funnel. It moves through the steps on its own until the visitor taps a layer.
const AUTO_MS = 3500;

function PhoneFunnel() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % LAYERS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, auto, inView]);

  const pick = (i) => {
    setAuto(false);
    setActive(i);
  };

  const current = LAYERS[active];

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      variants={{ show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } }}
      className="mt-8 w-full max-w-[420px] mx-auto flex flex-col gap-1.5"
    >
      {LAYERS.map((layer, i) => {
        const inset = ((layer.top - layer.bottom) / 2 / layer.top) * 100;
        const shape = inset > 0 ? `polygon(0 0, 100% 0, ${100 - inset}% 100%, ${inset}% 100%)` : undefined;
        const on = i === active;
        return (
          <motion.button
            key={layer.title}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={on}
            variants={{
              hidden: { opacity: 0, y: -24, scaleX: 0.92 },
              show: { opacity: 1, y: 0, scaleX: 1, transition: { duration: 0.7, ease: EASE } },
            }}
            style={{ width: `${layer.top}%`, clipPath: shape }}
            className={`relative mx-auto h-[54px] flex items-center justify-center gap-2.5 transition-colors duration-500 ${
              inset === 0 ? "rounded-xl" : ""
            } ${on ? "bg-[#cca027]" : layer.bg}`}
          >
            <span className={`font-serif text-[13px] tabular-nums transition-colors duration-500 ${on ? "text-[#291b03]/70" : "text-[#b08810]"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-serif text-[17px] tracking-tight text-[#291b03]">{layer.title}</span>
          </motion.button>
        );
      })}

      {/* Tip of the funnel: the result */}
      <motion.div
        variants={{
          hidden: { opacity: 0, scale: 0.85 },
          show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
        }}
        className="mx-auto mt-1 w-[58%] rounded-full border border-[#cca027]/60 bg-[#FBF8F3] px-4 py-2.5 text-center"
      >
        <p className="font-serif text-[#291b03] text-[15px] tracking-tight">
          More walk-ins <span className="italic text-[#b08810]">&amp; sales</span>
        </p>
      </motion.div>

      {/* Detail card for the selected layer */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
        }}
        className="relative mt-5 rounded-2xl bg-white border border-[#E0CD94]/70 shadow-[0_14px_40px_rgba(41,27,3,0.08)] px-5 pt-5 pb-4 overflow-hidden"
        aria-live="polite"
      >
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#cca027] to-[#b08810]" aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="min-h-[112px]"
          >
            <p className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#b08810]">
              Step {String(active + 1).padStart(2, "0")} of {String(LAYERS.length).padStart(2, "0")}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl tracking-tight text-[#291b03]">{current.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#291b03]/70">{current.text}</p>
          </motion.div>
        </AnimatePresence>

        {/* step dots + hint */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {LAYERS.map((l, i) => (
              <button
                key={l.title}
                type="button"
                onClick={() => pick(i)}
                aria-label={`Show ${l.title}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-[#cca027]" : "w-1.5 bg-[#E0CD94]"}`}
              />
            ))}
          </div>
          <span className="text-[11px] text-[#291b03]/45">Tap a layer</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WhatWeDo() {
  const isPhone = useIsPhone();
  return (
    <section id="what-we-do" className="w-full bg-transparent py-12 md:py-16 px-6 md:px-12 overflow-hidden">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: EASE }}
        className="text-center font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.1]"
      >
        What we <span className="italic text-[#cca027]">do</span>
      </motion.h2>

      {isPhone && <PhoneFunnel />}

      {/* Funnel (tablet & desktop): layers drop in one after another when the section scrolls into view */}
      {!isPhone && (
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{ show: { transition: { staggerChildren: STEP, delayChildren: 0.15 } } }}
        className="mt-8 md:mt-10 w-full max-w-[720px] mx-auto flex flex-col gap-1.5 md:gap-2"
      >
        {LAYERS.map((layer) => (
          <Layer key={layer.title} layer={layer} />
        ))}

        {/* Arrow, then the outcome */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -10 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
          }}
          className="flex justify-center pt-1 text-[#cca027]"
          aria-hidden="true"
        >
          <motion.svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M6 9l6 6 6-6" />
          </motion.svg>
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, scale: 0.85 },
            show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE } },
          }}
          className="mx-auto w-[58%] min-w-[220px] rounded-xl bg-gradient-to-r from-[#cca027] to-[#b08810] px-6 py-3 md:py-3.5 text-center shadow-[0_10px_30px_rgba(204,160,39,0.25)]"
        >
          <p className="font-serif text-[#291b03] text-lg md:text-xl tracking-tight">More walk-ins and sales</p>
        </motion.div>
      </motion.div>
      )}
    </section>
  );
}
