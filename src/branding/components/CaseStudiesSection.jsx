import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
import ReelVideoPlayer from "./ReelVideoPlayer.jsx";

import cardCase1Img from "../assets/casestudy/card-case-1.jpg";
import cardCase2Img from "../assets/casestudy/card-case-2.jpg";
import cardCase3Img from "../assets/casestudy/card-case-3.jpg";
import cardCase4Img from "../assets/casestudy/card-case-4.jpg";
import cardCase5Img from "../assets/casestudy/card-case-5.jpg";
import tileBazaarGoogleImg from "../assets/casestudy/tile-bazaar-google-ranking.jpg";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.85, delay, ease: EASE },
});

// TEMPORARY: lets you compare the two ways of opening a case study.
// "popup": full-screen popup over the page. "panel": a panel opens below the cards.
// Once one is chosen, set DEFAULT_OPEN_MODE to it and set SHOW_MODE_SWITCH to false.
const DEFAULT_OPEN_MODE = "popup";
const SHOW_MODE_SWITCH = true;

// ---------------------------------------------------------------------------
// Case studies, from the "Case Study Data" doc, in the doc's order.
//   Card: headline (lead + gold highlight + tail) and the company name.
//   Detail: metrics, steps and reels.
//   reels: { code, ok }. ok: false = Instagram says "broken or removed"
//   (checked Dec 2026), so a "Watch on Instagram" card is shown instead.
// ---------------------------------------------------------------------------
const CASE_STUDIES = [
  {
    id: "gc-chennai-dead-stock",
    company: "GC Tiles Chennai",
    cover: cardCase1Img,
    lead: "",
    highlight: "₹87 Lakh",
    tail: "worth of dead stock sitting since two years, cleared in just 60 days",
    cardHeadline: {
      lead: "2 years of dead stock cleared in",
      highlight: "just 60 days",
      tail: "",
    },
    metrics: [
      { value: "₹87L", label: "Dead stock cleared" },
      { value: "₹60k", label: "Ad spent" },
      { value: "145x", label: "Return on ad spent" },
      { value: "2", label: "Months" },
    ],
    steps: [
      {
        title: "Made the showroom known locally",
        text: "Made the GC Tiles showroom known locally, highlighting what kind of showroom it is, what makes their tiles different, and why homeowners and contractors should care. Content for different stages of awareness.",
      },
      {
        title: "Turned that awareness into visits",
        text: "Ads that showed real tile applications, not generic sale banners, plus simple WhatsApp follow-up.",
      },
      {
        title: "Converted those visits into cash flow",
        text: "Cleared 87 lakhs in old stock and freed up space, while monthly sales stayed steady.",
      },
    ],
    reels: [
      { code: "DejntL4iiaE", ok: true },
      { code: "Dc_OHtuAPyc", ok: true },
      { code: "DcDybErEzLZ", ok: true },
      { code: "DUacokQEcbS", ok: true },
      { code: "DUDi84GikaV", ok: true },
    ],
  },
  {
    id: "gc-hyderabad",
    company: "GC Tiles Hyderabad",
    cover: cardCase2Img,
    lead: "",
    highlight: "3X",
    tail: "daily showroom walk‑ins within the first month",
    metrics: [
      { value: "3X", label: "Daily showroom walk-ins" },
      { value: "5⁠–⁠10 → 25⁠–⁠30", label: "Within the first month" },
    ],
    steps: [
      {
        title: "Building a stronger digital identity",
        points: [
          "Simplified product sharing through digital e-catalogues and e-cards.",
          "Established GC Tiles' positioning as a manufacturer with its own production facility, not just another tile showroom.",
          "Highlighted its exclusive mock-up section, large showroom displays and warehouse facilities.",
        ],
      },
      {
        title: "Creating a persona-led content system",
        points: [
          "Developed content for different customer awareness stages.",
          "Built separate communication angles for homeowners, contractors and builders.",
          "Showcased manufacturing capabilities, product quality and real-life tile applications to differentiate GC Tiles from competing showrooms.",
        ],
      },
      {
        title: "Building an inquiry-to-visit system",
        points: [
          "Streamlined inquiry management so incoming leads wouldn't get missed.",
          "Established a structured response and follow-up process.",
          "Connected digital enquiries with showroom visits and potential purchases.",
        ],
      },
    ],
    reels: [
      // gctileshyderabad does not allow its reels to be embedded, so these play from the
      // MP4 files saved in public/reels (`file` = the file's name there).
      // coverAt: these videos open on a dark frame, so the cover is taken 1.5s in.
      { code: "DgNK1J7ljev", file: "snapgram.io_DgNK1J7ljev.mp4", ok: true, coverAt: 1.5 },
      { file: "snapgram.io_6v1nbxug88r3.mp4", ok: true, coverAt: 1.5 },
      { file: "snapgram.io_8ek22hiw5y8q.mp4", ok: true, coverAt: 1.5 },
      { file: "Video-56445.mp4", ok: true, coverAt: 1.5 },
    ],
  },
  {
    id: "shreeji-tiles",
    company: "Shreeji Tiles",
    cover: cardCase3Img,
    lead: "From 50% to",
    highlight: "90% qualified leads",
    tail: "in just 1.5 months",
    metrics: [
      { value: "₹17,633", label: "Total ad spend" },
      { value: "183", label: "Total leads" },
      { value: "165", label: "Qualified leads (90%, up from 50%)" },
      { value: "₹107", label: "Cost per qualified lead (down from ₹150 to ₹200)" },
    ],
    steps: [
      {
        title: "Brought the brand back to life",
        text: "Shreeji Tiles' page had gone quiet. We reactivated it and gave it a clear identity: what the showroom offers, what makes the tiles different, and why homeowners should visit.",
      },
      {
        title: "Rebuilt the performance strategy from scratch",
        text: "Half the leads weren't qualified, and each one cost too much. We changed the targeting, creatives and messaging so ads reached people actually looking to buy tiles.",
      },
      {
        title: "Added qualification stages to the funnel",
        text: "Only genuinely interested people could enter the funnel. Unqualified visitors couldn't even submit a lead, so the sales team only spoke to serious buyers.",
      },
      {
        title: "Turned wasted spend into quality leads",
        text: "In 1.5 months, 9 out of 10 leads were qualified, at a much lower cost.",
      },
    ],
    reels: [],
  },
  {
    id: "tile-bazaar-uk",
    company: "Tile Bazaar Slough UK",
    cover: cardCase4Img,
    lead: "",
    highlight: "Top 3 on Google and AI.",
    tail: "A brand‑new online store.",
    metrics: [],
    steps: [
      {
        title: "Built the brand",
        text: "Before anything else, Tile Bazaar needed an identity people could recognise and trust. We created their branding from the ground up: look, feel and voice.",
      },
      {
        title: "Launched an e-commerce website",
        text: "We designed and built a clean online store so customers could browse the range and buy tiles without stepping into the showroom first.",
      },
      {
        title: "Ranked them locally on Google",
        text: "Through SEO and Google profile optimisation, Tile Bazaar now shows up in the top three whenever someone in Slough searches for a tile shop. That's where buyers decide, and Tile Bazaar is now in front of them.",
      },
    ],
    wideImage: tileBazaarGoogleImg,
    wideImageAlt: "Google Search results for tile shop slough showing Tile Bazaar Slough in the top 3",
    reels: [],
  },
  {
    id: "gc-chennai-revenue",
    company: "GC Tiles Chennai",
    cover: cardCase5Img,
    lead: "",
    highlight: "₹2 Cr → ₹3.5 Cr",
    tail: "a month",
    metrics: [
      { value: "₹2 Cr → ₹3.5 Cr", label: "Monthly revenue" },
      { value: "75%", label: "Growth in monthly revenue" },
      { value: "18 months", label: "Of partnership" },
    ],
    intro: "One year. Right strategy, consistent content, and a team effort with the brand.",
    steps: [
      {
        title: "Expanding market awareness",
        text: "Introduced new product categories to potential customers by showcasing their features, applications and unique value.",
      },
      {
        title: "Reaching the right audience",
        text: "Created targeted content and marketing campaigns to put the right products in front of people who were most likely to be interested in them.",
      },
      {
        title: "Turning interest into showroom visits",
        text: "Guided potential customers from discovering new products online to visiting the showroom and making purchases.",
      },
    ],
    reels: [
      { code: "DaSsv-njmzP", ok: true },
      { code: "Daw8cjOCF_f", ok: true },
      { code: "DPOd2prlduR", ok: true },
    ],
  },
];

// ---------------------------------------------------------------------------
// Small pieces
// ---------------------------------------------------------------------------
function Headline({ study, highlightClass }) {
  return (
    <>
      {study.lead && `${study.lead} `}
      <span className={`italic ${highlightClass}`}>{study.highlight}</span>
      {study.tail && ` ${study.tail}`}
    </>
  );
}

function ArrowIcon({ className = "" }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function InstagramIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ReelTile({ code, file, ok, coverAt }) {
  const url = code ? `https://www.instagram.com/reel/${code}/` : "https://www.instagram.com/";
  // If the MP4 for this reel isn't in public/reels yet, show the Instagram link instead.
  const [missing, setMissing] = useState(false);
  const playable = ok && !missing;
  return (
    <div className="flex-shrink-0 w-[150px] sm:w-[180px] md:w-[200px] snap-start">
      <div className="relative aspect-[9/16] rounded-2xl overflow-hidden isolate [transform:translateZ(0)] bg-[#291b03]/5 border border-[#cca027]/20">
        {playable ? (
          <ReelVideoPlayer
            src={`/reels/${file || `${code}.mp4`}`}
            title="Campaign reel"
            size="sm"
            onError={() => setMissing(true)}
            coverAt={coverAt}
          />
        ) : (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#E0CD94]/45 to-[#E0CD94]/15 text-[#291b03]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fbf8f3] text-[#cca027] shadow-[0_10px_30px_rgba(204,160,39,0.25)] group-hover:scale-110 transition-transform duration-500">
              <InstagramIcon className="w-6 h-6" />
            </span>
            <span className="font-serif text-lg tracking-tight">Watch on Instagram</span>
          </a>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tall reel-shaped card
// ---------------------------------------------------------------------------
function CaseCard({ study, index, active, onOpen }) {
  return (
    <Motion.button
      type="button"
      {...fadeUp(0.08 * index)}
      onClick={onOpen}
      aria-label={`Open case study: ${study.company}`}
      className={`group relative flex-shrink-0 w-[68vw] max-w-[280px] sm:w-[260px] lg:w-auto lg:max-w-none snap-start aspect-[9/16] rounded-[24px] overflow-hidden text-left cursor-pointer bg-[#1a1308] shadow-[0_18px_45px_rgba(41,27,3,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(41,27,3,0.28)] ${
        active ? "ring-2 ring-[#cca027] ring-offset-4 ring-offset-[#FBF8F3]" : ""
      }`}
    >
      <img
        src={study.cover}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />

      {/* Dark scrim so the text reads on any photo */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20" />

      {/* Top: case number */}
      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-white/85">
        <span className="w-1.5 h-1.5 rounded-full bg-[#cca027]" aria-hidden="true" />
        Case {String(index + 1).padStart(2, "0")}
      </span>

      {/* Bottom: big heading + small company (uniform slot heights so all 5 headings start at the same line) */}
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <h3 className="font-serif text-white text-[24px] md:text-[26px] lg:text-[22px] xl:text-[26px] leading-[1.12] tracking-tight text-balance min-h-[3.4em]">
          <Headline study={study.cardHeadline || study} highlightClass="text-[#E0CD94]" />
        </h3>
        <div className="mt-4 flex items-center justify-between gap-3 min-h-[36px]">
          <p className="flex items-center gap-2.5 text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70">
            <span aria-hidden="true" className="w-5 h-px bg-[#cca027] flex-shrink-0" />
            {study.company}
          </p>
          <span className="flex-shrink-0 w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white group-hover:bg-[#cca027] group-hover:border-[#cca027] group-hover:text-[#291b03] transition-colors duration-300">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </Motion.button>
  );
}

// ---------------------------------------------------------------------------
// Detail content (used by both the popup and the panel)
// ---------------------------------------------------------------------------
function CaseDetail({ study, onClose, sticky = false }) {
  return (
    <div className="text-[#291b03]">
      {/* Top bar: company + close. In the popup it stays pinned while the content scrolls. */}
      <div
        className={`flex items-center justify-between gap-4 ${
          sticky
            ? "sticky top-0 z-20 -mx-5 sm:-mx-10 md:-mx-12 px-5 sm:px-10 md:px-12 pt-3 sm:pt-0 pb-3 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#cca027]/15 sm:border-b-0 sm:bg-[#FBF8F3]"
            : ""
        }`}
      >
        <p className="flex items-center gap-2.5 md:gap-3 text-[10px] md:text-xs font-semibold tracking-[0.22em] md:tracking-[0.25em] uppercase text-[#291b03]/60 min-w-0">
          <span aria-hidden="true" className="w-6 md:w-8 h-px bg-[#cca027] flex-shrink-0" />
          <span className="truncate">{study.company}</span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-full border border-[#cca027]/40 flex items-center justify-center hover:bg-[#cca027] hover:border-[#cca027] transition-colors duration-300 cursor-pointer"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Heading */}
      <h3 className="mt-4 md:mt-3 font-serif text-[22px] sm:text-[30px] md:text-[38px] leading-[1.18] md:leading-[1.1] tracking-tight text-balance max-w-[820px]">
        <Headline study={study} highlightClass="text-[#cca027]" />
      </h3>
      {study.intro && (
        <p className="mt-2.5 md:mt-3 text-[#291b03]/70 text-[13px] md:text-[15px] leading-relaxed max-w-[600px]">{study.intro}</p>
      )}

      {/* Metrics */}
      {study.metrics.length > 0 && (
        <div
          className={`mt-5 md:mt-8 grid grid-cols-2 gap-2.5 md:gap-0 ${
            study.metrics.length >= 4 ? "md:grid-cols-4" : study.metrics.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          } md:border-y border-[#cca027]/25`}
        >
          {study.metrics.map((m, i) => (
            <div
              key={m.label}
              className={`rounded-xl md:rounded-none bg-white md:bg-transparent border border-[#cca027]/20 md:border-0 px-3.5 py-3 md:px-0 md:py-5 md:pr-4 ${
                study.metrics.length % 2 === 1 && i === study.metrics.length - 1 ? "col-span-2 md:col-span-1" : ""
              } ${i > 0 ? "md:pl-6 md:border-l md:border-[#cca027]/20" : ""}`}
            >
              <p className="font-serif text-[22px] md:text-[30px] leading-none tracking-tight text-[#cca027]">{m.value}</p>
              <p className="mt-1.5 text-[9.5px] md:text-[11px] font-semibold tracking-[0.1em] md:tracking-[0.12em] uppercase text-[#291b03]/55 leading-snug">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Steps */}
      <div className="mt-8 md:mt-10">
        <p className="text-[10px] md:text-xs font-semibold tracking-[0.22em] uppercase text-[#b08810]">What we did</p>
        <ol className="mt-4 md:mt-5 space-y-5 md:space-y-7">
          {study.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-3.5 md:gap-5">
              {/* thin line joining the step numbers */}
              {i < study.steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-[13px] md:left-[19px] top-9 md:top-12 -bottom-4 md:-bottom-5 w-px bg-[#cca027]/25" />
              )}
              <span className="relative flex-shrink-0 w-7 h-7 md:w-10 md:h-10 rounded-full bg-[#F3EAD0] border border-[#cca027]/40 flex items-center justify-center font-serif text-sm md:text-lg text-[#b08810]">
                {i + 1}
              </span>
              <div className="min-w-0 md:pt-0.5">
                <h4 className="font-serif text-[18px] md:text-[26px] tracking-tight leading-snug pt-0.5 md:pt-0">{step.title}</h4>
                {step.text && <p className="mt-1 md:mt-1.5 text-[#291b03]/70 text-[14px] md:text-[17px] leading-[1.65] md:leading-relaxed">{step.text}</p>}
                {step.points && (
                  <ul className="mt-1.5 md:mt-2 space-y-1 md:space-y-1.5">
                    {step.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[#291b03]/70 text-[14px] md:text-[17px] leading-[1.6] md:leading-relaxed">
                        <span aria-hidden="true" className="mt-[0.62em] w-1.5 h-1.5 rounded-full bg-[#cca027] flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Wide proof image (when provided, e.g. Tile Bazaar Google ranking) */}
      {study.wideImage && (
        <div className="mt-8 md:mt-10">
          <div className="w-full rounded-xl md:rounded-2xl overflow-hidden border border-[#cca027]/25 bg-white shadow-[0_15px_40px_rgba(41,27,3,0.10)]">
            <img
              src={study.wideImage}
              alt={study.wideImageAlt || study.company}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}

      {/* Reels */}
      {study.reels.length > 0 && (
        <div className="mt-8 md:mt-10">
          <p className="text-[10px] md:text-xs font-semibold tracking-[0.22em] uppercase text-[#b08810]">Reels from this campaign</p>
          <div className="mt-4 md:mt-5 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto snap-x scroll-px-5 sm:scroll-px-0 pb-3 [scrollbar-width:thin]">
            <div className="flex w-max mx-auto gap-4">
              {study.reels.map((r) => (
                <ReelTile key={r.code || r.file} code={r.code} file={r.file} ok={r.ok} coverAt={r.coverAt} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Popup (mode "popup")
// ---------------------------------------------------------------------------
function CasePopup({ study, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.lenis?.start();
    };
  }, [onClose]);

  return (
    <Motion.div
      className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${study.company} case study`}
    >
      <div className="absolute inset-0 bg-[#140d03]/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <Motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.5, ease: EASE }}
        data-lenis-prevent
        className="relative w-full max-w-[1120px] max-h-[90svh] overflow-y-auto overscroll-contain rounded-t-[24px] sm:rounded-[28px] bg-[#FBF8F3] px-5 pb-8 pt-2 sm:p-10 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.45)]"
      >
        {/* grab handle (phones) */}
        <div aria-hidden="true" className="sm:hidden mx-auto mb-1 h-1 w-10 rounded-full bg-[#291b03]/15" />
        <CaseDetail study={study} onClose={onClose} sticky />
      </Motion.div>
    </Motion.div>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------
export default function CaseStudiesSection() {
  const [openId, setOpenId] = useState(null);
  const [mode, setMode] = useState(DEFAULT_OPEN_MODE);
  const panelRef = useRef(null);

  // Phone/tablet card row: side arrows + dots
  const rowRef = useRef(null);
  const [cardIndex, setCardIndex] = useState(0);
  const cardStep = () => {
    const row = rowRef.current;
    const first = row?.children[0];
    if (!row || !first) return 0;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };
  const onRowScroll = () => {
    const row = rowRef.current;
    const step = cardStep();
    if (!row || !step) return;
    // at the far right the last card counts as current, even if it can't snap to the left edge
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    setCardIndex(atEnd ? CASE_STUDIES.length - 1 : Math.round(row.scrollLeft / step));
  };
  const goToCard = (i) => {
    const row = rowRef.current;
    if (!row) return;
    const target = Math.max(0, Math.min(CASE_STUDIES.length - 1, i));
    setCardIndex(target); // update the arrows/dots right away; swiping updates them via onRowScroll
    row.scrollTo({ left: target * cardStep(), behavior: "smooth" });
  };

  const openStudy = CASE_STUDIES.find((s) => s.id === openId) || null;
  const close = useCallback(() => setOpenId(null), []);

  // Panel mode: bring the opened panel into view
  useEffect(() => {
    if (mode !== "panel" || !openId) return;
    const t = setTimeout(() => {
      const el = panelRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 24;
      if (window.lenis) window.lenis.scrollTo(top);
      else window.scrollTo({ top, behavior: "smooth" });
    }, 120);
    return () => clearTimeout(t);
  }, [mode, openId]);

  return (
    <div className="w-full bg-transparent py-16 md:py-24">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 md:pb-12">
          <div>
            <Motion.p
              {...fadeUp(0)}
              className="flex items-center gap-3 text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#291b03]/60"
            >
              <span aria-hidden="true" className="w-8 h-px bg-[#cca027]" />
              Case Studies
            </Motion.p>
            <Motion.h2
              {...fadeUp(0.1)}
              className="mt-5 font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.1]"
            >
              Showrooms we&apos;ve <span className="italic text-[#cca027]">scaled</span>
            </Motion.h2>
          </div>

          {/* TEMPORARY: switch between the two open styles */}
          {SHOW_MODE_SWITCH && (
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#291b03]/50">Open as</span>
              <div className="inline-flex rounded-full border border-[#cca027]/40 p-1 bg-white/60">
                {[
                  { id: "popup", label: "Popup" },
                  { id: "panel", label: "Panel" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMode(m.id);
                      setOpenId(null);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 cursor-pointer ${
                      mode === m.id ? "bg-[#291b03] text-[#FBF8F3]" : "text-[#291b03]/70 hover:text-[#291b03]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ================= TALL CARDS ================= */}
        {/* Swipe row on mobile/tablet (with side arrows), 5 across on desktop */}
        <div className="relative">
        <div
          ref={rowRef}
          onScroll={onRowScroll}
          className="-mx-6 md:-mx-12 px-6 md:px-12 lg:mx-0 lg:px-0 flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-6 md:scroll-px-12 pb-4 lg:pb-0 lg:grid lg:grid-cols-5 lg:overflow-visible [scrollbar-width:none]"
        >
          {CASE_STUDIES.map((study, i) => (
            <CaseCard
              key={study.id}
              study={study}
              index={i}
              active={mode === "panel" && openId === study.id}
              onOpen={() => setOpenId(openId === study.id && mode === "panel" ? null : study.id)}
            />
          ))}
        </div>

          {/* Side arrows (phone & tablet only) */}
          {[
            { dir: -1, label: "Previous case study", show: cardIndex > 0, side: "-left-3 md:-left-5" },
            { dir: 1, label: "Next case study", show: cardIndex < CASE_STUDIES.length - 1, side: "-right-3 md:-right-5" },
          ].map((a) => (
            <button
              key={a.dir}
              type="button"
              onClick={() => goToCard(cardIndex + a.dir)}
              aria-label={a.label}
              tabIndex={a.show ? undefined : -1}
              className={`lg:hidden absolute top-[calc(50%-8px)] -translate-y-1/2 ${a.side} z-10 w-11 h-11 rounded-full bg-[#FBF8F3] border border-[#cca027]/50 text-[#291b03] shadow-[0_8px_24px_rgba(41,27,3,0.25)] flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer ${
                a.show ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <ArrowIcon className={a.dir < 0 ? "rotate-180" : ""} />
            </button>
          ))}
        </div>

        {/* Counter + dots (phone & tablet only) */}
        <div className="lg:hidden mt-3 flex items-center justify-between">
          <p className="font-serif text-[15px] text-[#291b03] tabular-nums">
            {String(cardIndex + 1).padStart(2, "0")}
            <span className="text-[#291b03]/35"> / {String(CASE_STUDIES.length).padStart(2, "0")}</span>
          </p>
          <div className="flex items-center gap-1.5">
            {CASE_STUDIES.map((study, i) => (
              <button
                key={study.id}
                type="button"
                onClick={() => goToCard(i)}
                aria-label={`Go to case study ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${i === cardIndex ? "w-6 bg-[#cca027]" : "w-1.5 bg-[#E0CD94]"}`}
              />
            ))}
          </div>
          <span className="text-[11px] text-[#291b03]/45">Swipe for more</span>
        </div>

        {/* ================= PANEL MODE: details open below the cards ================= */}
        {mode === "panel" && (
          <div ref={panelRef}>
            <AnimatePresence mode="wait">
              {openStudy && (
                <Motion.div
                  key={openStudy.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 rounded-[28px] border border-[#cca027]/25 bg-white/70 p-6 sm:p-10 md:p-12 shadow-[0_20px_55px_rgba(41,27,3,0.08)]">
                    <CaseDetail study={openStudy} onClose={close} />
                  </div>
                </Motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* ================= POPUP MODE ================= */}
      {createPortal(
        <AnimatePresence>
          {mode === "popup" && openStudy && <CasePopup key={openStudy.id} study={openStudy} onClose={close} />}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
