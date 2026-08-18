import { useState } from "react";
import { motion } from "framer-motion";
import SynapseXLogo from "./SynapseXLogo";
import SquashHamburger from "./SquashHamburger";
import ScrambleText from "./ScrambleText";

interface NavbarProps {
  entranceComplete: boolean;
}

function scrollToY(y: number) {
  window.scrollTo({ top: y, behavior: "smooth" });
}

export default function Navbar({ entranceComplete }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutHovered, setAboutHovered] = useState(false);
  const [metricsHovered, setMetricsHovered] = useState(false);
  const [downloadHovered, setDownloadHovered] = useState(false);

  const handleAbout = () => {
    scrollToY(window.innerHeight);
    setMenuOpen(false);
  };

  const handleMetrics = () => {
    scrollToY(window.innerHeight * 2);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full h-20 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Desktop */}
      <div className="hidden sm:flex items-center gap-2">
        <motion.div
          className={`h-12 px-5 bg-white/15 backdrop-blur-md rounded-[14px] items-center gap-2 ${
            menuOpen ? "hidden md:flex" : "flex"
          }`}
          whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.22)" }}
          whileTap={{ scale: 0.98 }}
        >
          <SynapseXLogo className="text-white" width={18} height={18} />
          <span className="text-white text-[16px] font-medium tracking-tight">SynapseX</span>
        </motion.div>

        <motion.div
          className="h-12 rounded-[14px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
          animate={{ width: menuOpen ? 290 : 48 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
        >
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className={`flex items-center justify-center shrink-0 text-white transition-colors ${
              menuOpen
                ? "w-9 h-9 rounded-[11px] bg-white/10 hover:bg-white/20 ml-1.5"
                : "w-12 h-12 rounded-[14px]"
            }`}
          >
            <SquashHamburger isOpen={menuOpen} />
          </button>

          <motion.div
            className="flex items-center gap-5 pl-4 pr-5 whitespace-nowrap"
            initial={false}
            animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : 15 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={handleAbout}
              onMouseEnter={() => setAboutHovered(true)}
              onMouseLeave={() => setAboutHovered(false)}
              className="text-[16px] font-normal text-white/85 hover:text-white transition-colors"
            >
              <ScrambleText text="About" isHovered={aboutHovered} />
            </button>
            <button
              onClick={handleMetrics}
              onMouseEnter={() => setMetricsHovered(true)}
              onMouseLeave={() => setMetricsHovered(false)}
              className="text-[16px] font-normal text-white/85 hover:text-white transition-colors"
            >
              <ScrambleText text="Metrics" isHovered={metricsHovered} />
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        className="hidden sm:flex h-12 px-6 bg-white rounded-full items-center gap-2 text-black"
        onMouseEnter={() => setDownloadHovered(true)}
        onMouseLeave={() => setDownloadHovered(false)}
        whileHover={{ scale: 1.03, backgroundColor: "#e2e2e6" }}
        whileTap={{ scale: 0.97 }}
      >
        <i className="bi bi-apple text-[16px]" />
        <ScrambleText text="Download" isHovered={downloadHovered} className="text-[16px]" />
      </motion.button>

      {/* Mobile */}
      <div className="flex sm:hidden items-center gap-1.5 w-full justify-between">
        <div className="flex items-center gap-1.5 flex-1">
          <motion.div
            className="h-9 bg-white/15 backdrop-blur-md rounded-[10px] flex items-center gap-1.5 overflow-hidden shrink-0"
            animate={{ width: menuOpen ? 0 : 110, paddingLeft: menuOpen ? 0 : 12, paddingRight: menuOpen ? 0 : 12 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          >
            <SynapseXLogo className="text-white shrink-0" width={14} height={14} />
            <span className="text-white text-[13px] font-medium tracking-tight whitespace-nowrap">
              SynapseX
            </span>
          </motion.div>

          <motion.div
            className="h-9 rounded-[10px] bg-white/15 backdrop-blur-md flex items-center overflow-hidden"
            animate={{ width: menuOpen ? "100%" : 36 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          >
            <button
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((o) => !o)}
              className={`flex items-center justify-center shrink-0 text-white transition-colors ${
                menuOpen
                  ? "w-7 h-7 rounded-[8px] bg-white/10 hover:bg-white/20 ml-1"
                  : "w-9 h-9 rounded-[10px]"
              }`}
            >
              <SquashHamburger isOpen={menuOpen} mobile />
            </button>

            <motion.div
              className="flex items-center gap-4 pl-3 pr-4 whitespace-nowrap"
              initial={false}
              animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : 15 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={handleAbout}
                className="text-[13px] font-normal text-white/85 hover:text-white transition-colors"
              >
                About
              </button>
              <button
                onClick={handleMetrics}
                className="text-[13px] font-normal text-white/85 hover:text-white transition-colors"
              >
                Metrics
              </button>
            </motion.div>
          </motion.div>
        </div>

        <button className="h-9 px-3.5 bg-white rounded-full flex items-center gap-1.5 text-black shrink-0">
          <i className="bi bi-apple text-[13px]" />
          <span className="text-[13px]">Download</span>
        </button>
      </div>
    </motion.nav>
  );
}
