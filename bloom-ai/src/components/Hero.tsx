import {
  Sparkles,
  Download,
  Wand2,
  BookOpen,
  ArrowRight,
  Menu,
} from 'lucide-react'
import { Twitter, Linkedin, Instagram } from '@/components/social-icons'
import heroFlowers from '@/assets/hero-flowers.png'

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4'

const PILLS = ['Artistic Gallery', 'AI Generation', '3D Structures']

export default function Hero() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 flex min-h-screen w-full flex-col lg:flex-row">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  )
}

function LeftPanel() {
  return (
    <section className="relative flex w-full flex-col p-4 lg:w-[52%] lg:p-6">
      <div className="liquid-glass-strong absolute inset-4 rounded-3xl lg:inset-6" />

      <div className="relative z-10 flex flex-1 flex-col p-4 lg:p-6">
        {/* Nav */}
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Bloom" className="h-8 w-8" />
            <span className="text-2xl font-semibold tracking-tighter text-white">
              bloom
            </span>
          </div>

          <button className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition-transform hover:scale-105 active:scale-95">
            <Menu className="h-4 w-4" />
            Menu
          </button>
        </nav>

        {/* Hero center */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <img src="/logo.png" alt="Bloom" className="mb-8 h-20 w-20" />

          <h1 className="max-w-2xl text-6xl leading-[1.05] tracking-[-0.05em] text-white lg:text-7xl">
            Innovating the{' '}
            <span className="font-serif italic text-white/80">
              spirit of bloom AI
            </span>
          </h1>

          <button className="liquid-glass-strong mt-10 flex items-center gap-3 rounded-full py-2 pr-2 pl-6 text-base text-white transition-transform hover:scale-105 active:scale-95">
            Explore Now
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
              <Download className="h-3.5 w-3.5" />
            </span>
          </button>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {PILLS.map((pill) => (
              <span
                key={pill}
                className="liquid-glass rounded-full px-4 py-2 text-xs text-white/80"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="text-center">
          <p className="mb-4 text-xs tracking-widest text-white/50 uppercase">
            Visionary Design
          </p>
          <p className="mx-auto max-w-md text-xl leading-snug text-white">
            <span className="font-display">We imagined a </span>
            <span className="font-serif italic text-white/80">realm</span>
            <span className="font-display"> with no ending.</span>
          </p>
          <div className="mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-white/20" />
            <span className="text-xs tracking-widest text-white/50">
              MARCUS AURELIO
            </span>
            <span className="h-px w-10 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  )
}

function RightPanel() {
  return (
    <section className="relative hidden w-[48%] flex-col p-6 lg:flex">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="liquid-glass flex items-center gap-3 rounded-full py-2 pr-2 pl-4">
          <a
            href="#"
            aria-label="Twitter"
            className="text-white transition-colors hover:text-white/80"
          >
            <Twitter className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-white transition-colors hover:text-white/80"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-white transition-colors hover:text-white/80"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
            <ArrowRight className="h-4 w-4 text-white" />
          </span>
        </div>

        <button className="liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95">
          <Sparkles className="h-4 w-4" />
        </button>
      </div>

      {/* Community card */}
      <div className="liquid-glass mt-6 w-56 rounded-2xl p-4">
        <p className="text-sm font-medium text-white">Enter our ecosystem</p>
        <p className="mt-1 text-xs leading-relaxed text-white/60">
          Join a growing community shaping the future of botanical design.
        </p>
      </div>

      {/* Bottom feature section */}
      <div className="liquid-glass mt-auto rounded-[2.5rem] p-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="liquid-glass rounded-3xl p-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              <Wand2 className="h-4 w-4 text-white" />
            </span>
            <p className="mt-4 text-sm font-medium text-white">Processing</p>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Real-time AI rendering of botanical structures.
            </p>
          </div>

          <div className="liquid-glass rounded-3xl p-5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              <BookOpen className="h-4 w-4 text-white" />
            </span>
            <p className="mt-4 text-sm font-medium text-white">
              Growth Archive
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Explore past designs and iterative bloom cycles.
            </p>
          </div>
        </div>

        <div className="liquid-glass mt-3 flex items-center gap-4 rounded-3xl p-4">
          <img
            src={heroFlowers}
            alt="Advanced plant sculpting"
            className="h-16 w-24 rounded-2xl object-cover"
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">
              Advanced Plant Sculpting
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Precision-grown forms guided by generative design.
            </p>
          </div>
          <button className="liquid-glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg text-white transition-transform hover:scale-105 active:scale-95">
            +
          </button>
        </div>
      </div>
    </section>
  )
}
