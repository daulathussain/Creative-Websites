import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';
import './App.css';

const EASE = [0.16, 1, 0.3, 1];
const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4';

const MENU_LINKS = ['Home', 'Features', 'Technology', 'About', 'Contact'];

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-mark"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="10.5"
        width="16"
        height="7"
        rx="3.5"
        fill="#0A0A0A"
        transform="rotate(-35 14 14)"
      />
      <rect
        x="6"
        y="10.5"
        width="16"
        height="7"
        rx="3.5"
        fill="#0A0A0A"
        opacity="0.35"
        transform="rotate(-35 14 14) translate(0 -9)"
      />
    </svg>
  );
}

function GridDotsIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="2.5" cy="2.5" r="1.5" fill="#FFFFFF" />
      <circle cx="9.5" cy="2.5" r="1.5" fill="#FFFFFF" />
      <circle cx="2.5" cy="9.5" r="1.5" fill="#FFFFFF" />
      <circle cx="9.5" cy="9.5" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

function Navbar({ menuOpen, onToggleMenu }) {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="navbar-left">
        <button
          className="brand nav-clickable"
          type="button"
          onClick={onToggleMenu}
          aria-label="Open menu"
        >
          <LogoMark />
          <span className="brand-name">NeuralKinetics</span>
        </button>

        <button
          className="menu-pill nav-clickable"
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="menu-pill-icon">
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="menu-pill-icon-inner"
            >
              <Plus size={12} strokeWidth={3} />
            </motion.span>
          </span>
          <span className="menu-pill-label">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <button
          className="tags-pill nav-clickable"
          type="button"
          onClick={onToggleMenu}
        >
          <span>Advanced Bionics</span>
          <span className="tags-pill-divider" />
          <span>Cognitive AI</span>
        </button>
      </div>

      <div className="navbar-right">
        <button
          className="adaptive-pill nav-clickable"
          type="button"
          onClick={onToggleMenu}
        >
          <span className="adaptive-pill-label">Adaptive Systems</span>
          <span className="adaptive-pill-icon">
            <GridDotsIcon />
          </span>
        </button>
      </div>
    </motion.nav>
  );
}

function MenuOverlay({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <motion.button
            className="menu-overlay-close"
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: -45 }}
            transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
          >
            <X size={16} strokeWidth={2} />
          </motion.button>

          <nav className="menu-overlay-links">
            {MENU_LINKS.map((link, i) => (
              <motion.a
                key={link}
                href="#"
                className="menu-overlay-link"
                onClick={onClose}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 24, opacity: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15 + i * 0.06,
                  ease: EASE,
                }}
              >
                {link}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BackgroundVideo() {
  return (
    <motion.div
      className="video-backdrop"
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, ease: EASE }}
    >
      <div className="video-wrapper">
        <video
          className="hero-video"
          src={VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </motion.div>
  );
}

function Footer() {
  return (
    <div className="footer-gradient">
      <motion.div
        className="footer-content"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
      >
        <div className="footer-left">
          <motion.div
            className="footer-subtitle"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          >
            <span className="subtitle-dot" />
            <span>Best digital banking card 2026</span>
          </motion.div>

          <motion.h1
            className="footer-heading"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          >
            One Card, Zero
            <br />
            Limits. Worldwide.
          </motion.h1>

          <motion.div
            className="footer-buttons"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
          >
            <button className="btn btn-primary" type="button">
              See Features
            </button>
            <button className="btn btn-secondary" type="button">
              How It Works
            </button>
          </motion.div>
        </div>

        <div className="footer-right">
          <button className="tag-pill" type="button">
            Neuromorphic
          </button>
          <button className="tag-pill" type="button">
            AGI
          </button>
          <button className="tag-pill" type="button">
            Cybernetics
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="hero-page">
      <Navbar menuOpen={menuOpen} onToggleMenu={toggleMenu} />
      <BackgroundVideo />
      <Footer />
      <MenuOverlay open={menuOpen} onClose={closeMenu} />
    </div>
  );
}

export default App;
