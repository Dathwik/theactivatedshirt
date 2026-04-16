import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 850)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 850)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const links = [
    { label: 'Shop', href: '#shop' },
    { label: 'Lookbook', href: '#lookbook' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <img
            src="/assets/logo.png"
            alt="The Activated Shirt"
            className="h-8 lg:h-10 w-auto"
          />
        </a>

        {/* Desktop nav */}
        {isDesktop && (
          <nav className="flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm tracking-widest uppercase font-medium text-brand-black hover:text-brand-grey transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}

        {/* CTA */}
        {isDesktop && (
          <a
            href="#shop"
            className="inline-flex items-center px-6 py-2.5 bg-brand-black text-brand-white text-xs tracking-widest uppercase font-medium hover:bg-brand-grey transition-colors"
          >
            Shop Now
          </a>
        )}

        {/* Mobile hamburger */}
        {!isDesktop && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-brand-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-brand-black transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-brand-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {!isDesktop && (
        <div
          className={`bg-brand-white border-t border-brand-light overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-64' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col px-6 py-4 gap-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-widest uppercase font-medium text-brand-black"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#shop"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-brand-black text-brand-white text-xs tracking-widest uppercase font-medium"
            >
              Shop Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
