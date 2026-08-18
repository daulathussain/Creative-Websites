import { useEffect, useRef } from "react";
import { ArrowRight, Camera, Globe, MessageCircle } from "lucide-react";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4";

const FADE_DURATION = 500;
const FADE_OUT_THRESHOLD = 0.55;

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const cancelFade = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const fade = (target: number, onComplete?: () => void) => {
      cancelFade();
      const startOpacity = parseFloat(
        video.style.opacity || (target === 1 ? "0" : "1")
      );
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / FADE_DURATION, 1);
        const opacity = startOpacity + (target - startOpacity) * progress;
        video.style.opacity = String(opacity);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onComplete?.();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    const handleLoadedData = () => {
      fadingOutRef.current = false;
      fade(1);
    };

    const handleTimeUpdate = () => {
      if (fadingOutRef.current) return;
      if (!video.duration) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= FADE_OUT_THRESHOLD) {
        fadingOutRef.current = true;
        fade(0);
      }
    };

    const handleEnded = () => {
      cancelFade();
      video.style.opacity = "0";
      setTimeout(() => {
        fadingOutRef.current = false;
        video.currentTime = 0;
        video.play();
        fade(1);
      }, 100);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
      cancelFade();
    };
  }, []);

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
        style={{ opacity: 0 }}
        src={VIDEO_SRC}
        autoPlay
        muted
        playsInline
      />

      <div className="relative z-10 min-h-screen flex flex-col">
        <nav className="relative z-20 pl-6 pr-6 py-6">
          <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Globe size={24} className="text-white" />
                <span className="text-white font-semibold text-lg">
                  Asme
                </span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a
                  href="#features"
                  className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                >
                  Pricing
                </a>
                <a
                  href="#about"
                  className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                >
                  About
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-white text-sm font-medium">
                Sign Up
              </button>
              <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium">
                Login
              </button>
            </div>
          </div>
        </nav>

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]">
          <h1
            className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Built for the curious
          </h1>

          <div className="max-w-xl w-full space-y-4">
            <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40 text-base"
              />
              <button
                type="button"
                aria-label="Submit"
                className="bg-white rounded-full p-3 text-black shrink-0"
              >
                <ArrowRight size={20} />
              </button>
            </div>

            <p className="text-white text-sm leading-relaxed px-4">
              Stay updated with the latest news and insights. Subscribe to
              our newsletter today and never miss out on exciting updates.
            </p>

            <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Manifesto
            </button>
          </div>
        </main>

        <div className="relative z-10 flex justify-center gap-4 pb-12">
          <button
            aria-label="Instagram"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <Camera size={20} />
          </button>
          <button
            aria-label="Twitter"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <MessageCircle size={20} />
          </button>
          <button
            aria-label="Website"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all"
          >
            <Globe size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
