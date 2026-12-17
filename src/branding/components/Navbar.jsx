import { motion as Motion } from "framer-motion";
import logo from "../assets/espresso-logo-light.png";
import metaPartnerLogo from "../assets/meta-business-partners-light.png";

function VerifiedBadge({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label="Verified Meta Business Partner"
    >
      <path
        d="M9.25 3.54 Q12.00 0.60 14.75 3.54 Q18.70 2.78 19.20 6.77 Q22.84 8.48 20.90 12.00 Q22.84 15.52 19.20 17.23 Q18.70 21.22 14.75 20.46 Q12.00 23.40 9.25 20.46 Q5.30 21.22 4.80 17.23 Q1.16 15.52 3.10 12.00 Q1.16 8.48 4.80 6.77 Q5.30 2.78 9.25 3.54Z"
        fill="#16803d"
      />
      <path
        d="M8.5 12.2l2.4 2.4 4.8-5.1"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Landing-page header: brand logo on the left, Meta Business Partner badge on the right.
// No navigation links. Sits over the dark hero background and scrolls away with it.
export default function Navbar() {
  return (
    <Motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute inset-x-0 top-0 z-[100] pointer-events-none"
    >
      <div className="pointer-events-auto w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-5 md:pt-8 flex items-center justify-between gap-4 sm:gap-6">
        <a href="/" className="flex-shrink-0" aria-label="The Espresso Media">
          <img
            src={logo}
            alt="The Espresso Media"
            className="h-12 md:h-16 lg:h-20 w-auto select-none"
            draggable="false"
          />
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <img
            src={metaPartnerLogo}
            alt="Meta Business Partners"
            className="w-[36vw] max-w-[155px] sm:max-w-[180px] md:max-w-none md:w-[230px] lg:w-[270px] h-auto select-none"
            draggable="false"
          />
          <VerifiedBadge className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-[26px] lg:h-[26px] flex-shrink-0 drop-shadow-[0_2px_8px_rgba(22,128,61,0.35)]" />
        </div>
      </div>
    </Motion.header>
  );
}
