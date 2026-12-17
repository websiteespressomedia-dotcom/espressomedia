import { useEffect, useRef, useState } from "react";

// Only one reel plays at a time: when a reel starts, it announces itself and every
// other reel player stops and goes back to its start (play button showing again).
const REEL_PLAY_EVENT = "reel-player:play";

function PlayIcon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="7 4 20 12 7 20 7 4" />
    </svg>
  );
}

function VolumeIcon({ muted }) {
  return muted ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

/** Local 9:16 MP4 reel player with tap-to-play/pause and mute toggle. */
export default function ReelVideoPlayer({ src, title = "Reel video", hidden = false, size = "md", onError, coverAt = 0.001 }) {
  const videoRef = useRef(null);
  const startedRef = useRef(false); // first play starts from 0, not from the cover frame
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const onOtherPlay = (e) => {
      const vid = videoRef.current;
      if (!vid || e.detail === vid || vid.paused) return;
      vid.pause();
      vid.currentTime = 0;
    };
    window.addEventListener(REEL_PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(REEL_PLAY_EVENT, onOtherPlay);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      if (!startedRef.current) {
        startedRef.current = true;
        vid.currentTime = 0;
      }
      vid.muted = isMuted;
      vid.play().then(() => setIsPlaying(true)).catch(() => {
        // Fallback to muted autoplay if browser blocks unmuted playback
        vid.muted = true;
        setIsMuted(true);
        vid.play().then(() => setIsPlaying(true)).catch(() => {});
      });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (vid) vid.muted = next;
  };

  const playCircleSize = size === "sm" ? "h-12 w-12" : "h-14 w-14";
  const playIconSize = size === "sm" ? "w-5 h-5 translate-x-0.5" : "w-6 h-6 translate-x-0.5";

  return (
    <div className="group relative w-full h-full bg-[#1a1308]">
      <video
        ref={videoRef}
        src={`${src}#t=${coverAt}`}
        aria-label={title}
        preload="metadata"
        loop
        playsInline
        muted={isMuted}
        onError={onError}
        onPause={() => setIsPlaying(false)}
        onPlay={() => {
          setIsPlaying(true);
          window.dispatchEvent(new CustomEvent(REEL_PLAY_EVENT, { detail: videoRef.current }));
        }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Play / Pause hit area */}
      <button
        type="button"
        onClick={togglePlay}
        tabIndex={hidden ? -1 : undefined}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        className={`absolute inset-0 flex items-center justify-center transition-colors duration-300 cursor-pointer ${
          isPlaying ? "bg-transparent" : "bg-black/20 hover:bg-black/30"
        }`}
      >
        <span
          className={`flex ${playCircleSize} items-center justify-center rounded-full bg-[#fbf8f3]/95 text-[#cca027] shadow-[0_10px_30px_rgba(41,27,3,0.3)] transition-all duration-300 ${
            isPlaying ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100 group-hover:scale-110"
          }`}
        >
          <PlayIcon className={playIconSize} />
        </span>
      </button>

      {/* Mute / Unmute control when playing */}
      {isPlaying && (
        <button
          type="button"
          onClick={toggleMute}
          tabIndex={hidden ? -1 : undefined}
          aria-label={isMuted ? "Unmute reel" : "Mute reel"}
          className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full bg-black/55 hover:bg-[#cca027] text-white hover:text-[#291b03] backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors duration-200 cursor-pointer"
        >
          <VolumeIcon muted={isMuted} />
        </button>
      )}
    </div>
  );
}
