import { motion } from "motion/react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4";

function EyePill() {
  return (
    <span className="w-[16px] md:w-[42px] lg:w-[62px] h-[9px] md:h-[22px] lg:h-[32px] border-[2px] border-[#1a1a1a] rounded-full inline-flex items-center justify-center mx-1 md:mx-2 align-middle">
      <span className="w-2 h-2 rounded-full bg-[#1a1a1a]" />
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] sm:min-h-[140vh] w-full flex flex-col items-center justify-start overflow-hidden bg-bg-base">
      {/* Background video */}
      <div className="absolute top-[15vh] sm:top-[20vh] left-0 w-full h-[95vh] sm:h-[120vh] z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-100"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-b from-bg-base to-transparent"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl w-full mx-auto px-8 md:px-16 lg:px-20 relative z-10 grid grid-cols-12 gap-x-4 md:gap-x-8 pt-36 sm:pt-44">
        <div className="col-span-12 md:col-span-10 md:col-start-2">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] tracking-tight"
          >
            <span className="text-[#1a1a1a]">Remix: Mentality offers </span>
            <span className="text-[#8e8e8e]">information</span>
            <br />
            <span className="text-[#8e8e8e]">and resources to help you manage</span>
            <br />
            <span className="text-[#8e8e8e]">
              your <EyePill /> mental wellbeing.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-8 sm:mt-10 max-w-md"
          >
            <div className="bg-white rounded-[6px] border border-black/[0.05] p-1 pl-4 flex items-center shadow-sm">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent outline-none text-sm text-[#1a1a1a] placeholder:text-[#8e8e8e] py-2"
              />
              <button
                type="button"
                aria-label="Submit"
                className="bg-[#1a1a1a] text-white w-9 h-9 rounded-full relative flex items-center justify-center shrink-0 hover:bg-[#1a1a1a]/85 transition-colors"
              >
                <ArrowIcon />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Language switcher - middle right edge */}
      <div className="hidden sm:flex absolute top-1/2 right-6 lg:right-10 -translate-y-1/2 z-10">
        <div className="flex items-center gap-2 bg-white/30 backdrop-blur-md border border-white/40 rounded-full px-4 py-2 text-xs text-[#1a1a1a] shadow-sm">
          <span className="font-medium">pl</span>
          <span className="text-[#1a1a1a]/40">—</span>
          <span className="text-[#1a1a1a]/50">en</span>
        </div>
      </div>

      {/* Bottom left corner */}
      <div className="absolute bottom-6 left-6 md:left-10 z-10 text-xs text-[#1a1a1a]/60 tracking-wide">
        2024
      </div>

      {/* Bottom right corner */}
      <div className="absolute bottom-6 right-6 md:right-10 z-10 text-xs text-[#1a1a1a]/60 tracking-wide">
        mental health tools
      </div>
    </section>
  );
}
