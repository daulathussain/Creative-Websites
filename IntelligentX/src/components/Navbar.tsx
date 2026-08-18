import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV_LINKS = ["service", "patient resources", "about us", "education center"];

function FlowerIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g fill="#1a1a1a">
        <ellipse cx="14" cy="7" rx="4.2" ry="6" />
        <ellipse cx="14" cy="21" rx="4.2" ry="6" />
        <ellipse cx="7" cy="14" rx="6" ry="4.2" />
        <ellipse cx="21" cy="14" rx="6" ry="4.2" />
      </g>
      <circle cx="14" cy="14" r="3" fill="#EDEEF5" />
    </svg>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div className="relative w-6 h-5 flex flex-col justify-center items-center">
      <motion.span
        className="absolute h-[1.5px] w-6 bg-[#1a1a1a] rounded-full"
        animate={{
          rotate: open ? 45 : 0,
          y: open ? 0 : -6,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute h-[1.5px] w-6 bg-[#1a1a1a] rounded-full"
        animate={{
          opacity: open ? 0 : 1,
        }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute h-[1.5px] w-6 bg-[#1a1a1a] rounded-full"
        animate={{
          rotate: open ? -45 : 0,
          y: open ? 0 : 6,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-6 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">
      <div className="grid grid-cols-12 max-w-7xl mx-auto px-6 md:px-8 items-center">
        {/* Left: Logo */}
        <div className="col-span-6 md:col-span-3 flex items-center gap-2">
          <FlowerIcon />
          <span className="font-display text-lg tracking-tight text-[#1a1a1a]">mėntality</span>
        </div>

        {/* Center: Desktop nav links */}
        <nav className="hidden md:flex md:col-span-6 items-center justify-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm lowercase text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right: actions */}
        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4 md:gap-6">
          <a
            href="#"
            className="hidden md:inline-block text-sm lowercase text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors"
          >
            find help
          </a>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#1a1a1a] text-white text-sm rounded-full px-5 py-2.5 hover:bg-[#1a1a1a]/85 transition-colors"
          >
            get started <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-10 h-10"
          >
            <HamburgerIcon open={open} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden overflow-hidden mx-6 mt-6"
          >
            <nav className="flex flex-col gap-1 bg-white/70 backdrop-blur-md rounded-2xl border border-black/[0.06] p-4 shadow-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={() => setOpen(false)}
                  className="text-sm lowercase text-[#1a1a1a]/80 hover:text-[#1a1a1a] py-2.5 px-2 rounded-lg hover:bg-black/[0.03] transition-colors"
                >
                  {link}
                </a>
              ))}
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="text-sm lowercase text-[#1a1a1a]/80 hover:text-[#1a1a1a] py-2.5 px-2 rounded-lg hover:bg-black/[0.03] transition-colors"
              >
                find help
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 bg-[#1a1a1a] text-white text-sm rounded-full px-5 py-2.5"
              >
                get started <span aria-hidden="true">→</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
