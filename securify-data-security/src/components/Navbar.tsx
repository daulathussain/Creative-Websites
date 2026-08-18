import Logo from './Logo'

const navLinks = ['platform', 'solutions', 'company', 'support']

function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-6 pt-6 md:px-10">
      <div className="flex items-center gap-2 rounded-full bg-neutral-900/90 py-3 pl-4 pr-6 backdrop-blur">
        <Logo />
        <span className="text-sm font-normal tracking-tight text-white">securify</span>
      </div>

      <div className="hidden items-center gap-1 rounded-full bg-neutral-900/90 px-3 py-2 backdrop-blur md:flex">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link}`}
            className="rounded-full px-5 py-2 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            {link}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="rounded-full bg-white px-6 py-3 text-sm font-normal text-black transition-colors hover:bg-neutral-200"
      >
        get started
      </button>
    </nav>
  )
}

export default Navbar
