import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const SAMPLE_VIDEOS = [
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    title: "تجربة 1",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    title: "تجربة 2",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    title: "تجربة 3",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    title: "تجربة 4",
  },
];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function VideoCard({ src, title }) {
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  const onTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    setCurrent(v.currentTime);
    setProgress(duration > 0 ? (v.currentTime / duration) * 100 : 0);
  }, [duration]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onMeta = () => setDuration(v.duration || 0);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("timeupdate", onTimeUpdate);
    return () => {
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [onTimeUpdate]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => { });
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const seekFromClientX = (clientX) => {
    const v = videoRef.current;
    const bar = barRef.current;
    if (!v || !bar || !duration) return;
    const rect = bar.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    v.currentTime = pct * duration;
  };

  const onBarClick = (e) => seekFromClientX(e.clientX);
  const onBarKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      seekFromClientX(e.currentTarget.getBoundingClientRect().left + e.currentTarget.offsetWidth / 2);
    }
  };

  return (
    <div
      className="group flex flex-col rounded-xl overflow-hidden bg-black shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
      dir="ltr"
    >
      <div className="relative aspect-video bg-neutral-900">
        <video
          ref={videoRef}
          src={src}
          className="h-[400px] w-[250px] object-cover"
          playsInline
          muted={muted}
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        <button
          type="button"
          onClick={togglePlay}
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/20 md:opacity-0 md:group-hover:opacity-100"
          // className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/20 md:opacity-0 md:group-hover:opacity-100 md:pointer-events-none md:group-hover:pointer-events-auto"
          aria-label={playing ? "إيقاف" : "تشغيل"}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur-sm">
            {playing ? <Pause className="h-6 w-6" fill="currentColor" /> : <Play className="h-6 w-6 ml-0.5" fill="currentColor" />}
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-3 bg-linear-to-b from-neutral-950 to-black px-3 pb-4 pt-3">
        <button
          type="button"
          ref={barRef}
          onClick={onBarClick}
          onKeyDown={onBarKeyDown}
          className="relative h-1 w-full cursor-pointer rounded-full bg-white outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label="شريط التقدم"
        >
          <span
            className="absolute left-0 top-0 h-full rounded-full bg-black transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-9 w-9 items-center justify-center text-white cursor-pointer"
            aria-label={playing ? "إيقاف" : "تشغيل"}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>

          <div className="flex items-center">
            <button
              type="button"
              onClick={toggleMute}
              className="flex h-9 w-9 items-center justify-center  text-white cursor-pointer"
              aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <p className="tabular-nums text-xs text-white/70">
              <span className="text-white">{formatTime(current)}</span>
              <span className="mx-1 text-white/40">/</span>
              <span>{formatTime(duration)}</span>
            </p>
          </div>
        </div>
        {title ? (
          <p className="text-center text-[11px] font-medium uppercase tracking-wider text-white/45" dir="rtl">
            {title}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function VideoShowcaseSection() {
  return (
    <section className="bg-[rgba(248,248,248,1)] py-12 sm:py-16 md:py-20" dir="rtl">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="mb-8 text-center sm:mb-10 md:mb-12">
          <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl md:text-3xl">مقاطع من OG-Sports</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-600 sm:text-base">
            شاهد لحظات من منتجاتنا وتجارب العملاء — تحكم كامل بالتشغيل والصوت.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {SAMPLE_VIDEOS.map((item) => (
            <VideoCard key={item.src} src={item.src} title={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
