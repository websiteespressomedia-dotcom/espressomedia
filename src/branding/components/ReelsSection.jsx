import { useState } from "react";
import ReelVideoPlayer from "./ReelVideoPlayer.jsx";

// "All Reels": an endless strip of reels moving right to left.
// Hovering (or focusing) a reel pauses the strip so it can be played.
const REELS = [
  { code: "DgAFTNGqYNT", handle: "gctiles_chennai" },
  { code: "Dd-mCwigGwu", handle: "leverpooltilesbanglore" },
  { code: "DgsDQPrT-iB", handle: "leverpooltilesbanglore" },
  { code: "DaiHDP5CHuH", handle: "tile_bazaar_slough_uk" },
  { code: "DeMWm2cEn--", handle: "gctiles_chennai" },
  { code: "DZ7gIavjRxt", handle: "gctiles_chennai" },
  { code: "DfuD6j1ird2", handle: "leverpooltilesbanglore" },
  { code: "Df7MDjanP1t", handle: "aevitasceramics" },
  { code: "Dc_O8TQFQgs", handle: "leverpooltilesbanglore" },
  { code: "DaR-ESXkXOK", handle: "leverpooltilesbanglore" },
  { code: "DeB9JjalU7b", handle: "aevitasceramics" },
];

function ReelCard({ code, handle, hidden }) {
  const reelUrl = `https://www.instagram.com/reel/${code}/`;
  // If the MP4 can't load (file missing), show a link to the reel on Instagram instead
  const [missing, setMissing] = useState(false);
  return (
    <div className="flex-shrink-0 pr-4 md:pr-6" aria-hidden={hidden || undefined}>
      <div className="relative w-[230px] md:w-[260px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#291b03]/5 border border-[#cca027]/20 shadow-[0_15px_40px_rgba(41,27,3,0.12)]">
        {missing ? (
          <a
            href={reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={hidden ? -1 : undefined}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#E0CD94]/45 to-[#E0CD94]/15 text-[#291b03]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fbf8f3] text-[#cca027] shadow-[0_10px_30px_rgba(204,160,39,0.25)] group-hover:scale-110 transition-transform duration-500">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="font-serif text-lg tracking-tight">Watch on Instagram</span>
          </a>
        ) : (
          <ReelVideoPlayer
            src={`/reels/${code}.mp4`}
            title={handle ? `Reel by @${handle}` : "Instagram reel"}
            hidden={hidden}
            onError={() => setMissing(true)}
          />
        )}
      </div>
      <a
        href={reelUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        className="mt-3 inline-block text-[11px] md:text-xs font-semibold tracking-[0.15em] uppercase text-[#291b03]/60 hover:text-[#cca027] transition-colors"
      >
        {handle ? `@${handle}` : "View reel"}
      </a>
    </div>
  );
}

export default function ReelsSection() {
  return (
    <section id="reels" className="w-full bg-transparent py-16 md:py-24 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col items-center text-center px-6 mb-10 md:mb-14">
        <h2 className="font-serif text-[#291b03] text-4xl md:text-6xl tracking-tight leading-[1.1]">
          Beyond the <span className="italic text-[#cca027]">Frame</span>
        </h2>
      </div>

      {/* Moving strip: two copies of the list, slid by -50% for a seamless loop */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="flex w-max animate-[reels-marquee_70s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {REELS.map((r) => (
            <ReelCard key={`a-${r.code}`} {...r} />
          ))}
          {REELS.map((r) => (
            <ReelCard key={`b-${r.code}`} {...r} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
