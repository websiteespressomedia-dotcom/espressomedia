import { useForm, ValidationError } from "@formspree/react";

// The "Book a call" form, shared by the hero and the Contact section.
// Both send to the same Formspree form. It renders the card's content only;
// the card itself (background, border, padding) is styled where it is used.
//   idPrefix: keeps input ids unique when the form is on the page twice.
//   compact:  slightly tighter spacing, for the hero.

const FORMSPREE_ID = "mnjnapry";

// Google Sheet "Leads from Espresso-Branding Page": every submission is also added there as a row.
// Paste the Web app URL from the sheet's Apps Script deployment (see google-apps-script/Code.gs).
// While this is empty, submissions only go to Formspree.
const SHEET_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycby26LT0DHUIBpebFvMf6OFea8OwTGFySxxbXSCMjs1Xvg3TUsRQ-46UDF3wE3gSEImPng/exec";

function sendToSheet(form) {
  if (!SHEET_WEBAPP_URL) return;
  const data = new FormData(form);
  const body = new URLSearchParams();
  for (const key of ["name", "whatsapp", "brand", "city", "website"]) body.append(key, data.get(key) || "");
  // "no-cors" + a plain form body: Apps Script doesn't answer browser CORS checks,
  // so we send without reading the reply. keepalive lets it finish even if the page changes.
  fetch(SHEET_WEBAPP_URL, { method: "POST", mode: "no-cors", body, keepalive: true }).catch(() => {});
}

export const WHATSAPP_URL =
  "https://wa.me/918758117559?text=Hi%20The%20Espresso%20Media%2C%20I%27d%20like%20to%20book%20a%20free%2015-min%20call%20for%20my%20showroom.";

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const labelClasses = "block text-[11px] sm:text-xs font-semibold text-[#44423d] mb-1 sm:mb-1.5";
const errorClasses = "text-red-600 text-xs mt-1 block";

export default function BookCallForm({ idPrefix = "contact", compact = false }) {
  const [state, sendToFormspree] = useForm(FORMSPREE_ID);

  // One submit goes to both places: the Google Sheet and Formspree (email).
  const handleSubmit = (e) => {
    sendToSheet(e.currentTarget);
    return sendToFormspree(e);
  };

  // Phones: shorter fields (text stays 16px so iPhones don't zoom in)
  const inputClasses = `w-full rounded-xl border border-[#d6d3cb] bg-white px-3.5 sm:px-4 py-2 ${
    compact ? "sm:py-2.5" : "sm:py-3"
  } text-base sm:text-sm text-[#1a1a1a] placeholder:text-[#9c9990] outline-none transition-colors duration-200 focus:border-[#0e6f38] focus:ring-2 focus:ring-[#0e6f38]/15`;
  const id = (field) => `${idPrefix}-${field}`;

  if (state.succeeded) {
    return (
      <div className={`${compact ? "py-8" : "py-10"} text-center`}>
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#22c55e]/15 border border-[#0e6f38]/25 flex items-center justify-center text-[#0e6f38] text-2xl font-bold">
          ✓
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-[#141414]">Call request received</h3>
        <p className="mt-2.5 text-sm text-[#5c5a54] leading-relaxed max-w-sm mx-auto">
          15 min Free call. No obligation. We&apos;ll reach out on WhatsApp within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className={`text-center ${compact ? "mb-4 sm:mb-5" : "mb-4 sm:mb-7"}`}>
        <h3 className={`${compact ? "text-2xl" : "text-2xl sm:text-[28px]"} font-bold tracking-tight text-[#141414]`}>
          Book a call
        </h3>
        <p className="mt-1.5 inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-[#66645e]">
          <span className="w-2 h-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
          Takes 20 seconds · Pick a day, we call you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-3 sm:space-y-4"}>
        {/* Name */}
        <div>
          <label htmlFor={id("name")} className={labelClasses}>Name</label>
          <input id={id("name")} name="name" type="text" required placeholder="Your full name" className={inputClasses} />
          <ValidationError prefix="Name" field="name" errors={state.errors} className={errorClasses} />
        </div>

        {/* WhatsApp number */}
        <div>
          <label htmlFor={id("whatsapp")} className={labelClasses}>WhatsApp number</label>
          <div className="flex items-stretch gap-2.5">
            <span className="inline-flex items-center justify-center rounded-xl bg-[#f3eee2] border border-[#e5decb] px-3.5 text-xs sm:text-sm font-bold text-[#291b03] whitespace-nowrap">
              IN +91
            </span>
            <input
              id={id("whatsapp")}
              name="whatsapp"
              type="tel"
              inputMode="numeric"
              required
              placeholder="10-digit number"
              className={inputClasses}
            />
          </div>
          <ValidationError prefix="WhatsApp number" field="whatsapp" errors={state.errors} className={errorClasses} />
        </div>

        {/* Brand name & City (side by side, also on phones) */}
        <div className={`grid grid-cols-2 ${compact ? "gap-3" : "gap-3 sm:gap-4"}`}>
          <div>
            <label htmlFor={id("brand")} className={labelClasses}>Brand name</label>
            <input id={id("brand")} name="brand" type="text" required placeholder="Showroom" className={inputClasses} />
            <ValidationError prefix="Brand name" field="brand" errors={state.errors} className={errorClasses} />
          </div>
          <div>
            <label htmlFor={id("city")} className={labelClasses}>City</label>
            <input id={id("city")} name="city" type="text" required placeholder="Your city" className={inputClasses} />
            <ValidationError prefix="City" field="city" errors={state.errors} className={errorClasses} />
          </div>
        </div>

        {/* Website / social media */}
        <div>
          <label htmlFor={id("website")} className={labelClasses}>Website / social media</label>
          <input id={id("website")} name="website" type="text" placeholder="yourwebsite.com or @yourbrand" className={inputClasses} />
          <ValidationError prefix="Website/social media" field="website" errors={state.errors} className={errorClasses} />
        </div>

        {/* CTA button with floating FREE CALL badge */}
        <div className="relative pt-2 sm:pt-3">
          <span
            aria-hidden="true"
            className="absolute right-3 top-0 z-10 rotate-[3deg] rounded-full bg-[#f6cf55] px-3 py-1 text-[10px] font-extrabold tracking-wider uppercase text-[#1a1405] shadow-sm pointer-events-none"
          >
            ⚡ FREE CALL
          </span>
          <button
            type="submit"
            disabled={state.submitting}
            className={`w-full rounded-xl bg-[#0e6f38] hover:bg-[#0b5b2e] active:scale-[0.99] text-white font-bold tracking-[0.06em] uppercase py-3.5 ${compact ? "" : "sm:py-4"} px-6 text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 shadow-[0_8px_24px_rgba(14,111,56,0.28)]`}
          >
            {state.submitting ? "BOOKING..." : "BOOK A CALL"}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <p className="pt-0.5 sm:pt-1 text-center text-[11px] sm:text-xs text-[#66645e] leading-relaxed">
          15 min Free call. No obligation. We&apos;ll reach out on WhatsApp within 24 hours.
        </p>
      </form>
    </>
  );
}
