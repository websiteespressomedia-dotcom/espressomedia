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
  return (
    <div className="flex-shrink-0 pr-4 md:pr-6" aria-hidden={hidden || undefined}>
      <div className="relative w-[230px] md:w-[260px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#291b03]/5 border border-[#cca027]/20 shadow-[0_15px_40px_rgba(41,27,3,0.12)]">
        <ReelVideoPlayer
          src={`/reels/${code}.mp4`}
          title={handle ? `Reel by @${handle}` : "Instagram reel"}
          hidden={hidden}
        />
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
