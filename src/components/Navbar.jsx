import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Instagram, Facebook, Twitter } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Weddings', path: '/weddings' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

// Elegant amphora vessel SVG mark
function AmphoraLogo({ color = '#FDF6EE', size = 28 }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 36 54" fill="none">
      {/* Vessel body */}
      <path
        d="M18 3 L22 3 L23.5 6.5 L26 14 C29 21 30 30 28.5 40 C27.5 46 23.5 51 18 51 C12.5 51 8.5 46 7.5 40 C6 30 7 21 10 14 L12.5 6.5 L14 3 Z"
        stroke={color} strokeWidth="1.3" fill="none" strokeLinejoin="round"
      />
      {/* Left handle */}
      <path
        d="M11 16 Q3 19 3 28 Q3 37 11 37"
        stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round"
      />
      {/* Right handle */}
      <path
        d="M25 16 Q33 19 33 28 Q33 37 25 37"
        stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round"
      />
      {/* Lip at top */}
      <line x1="13.5" y1="3" x2="22.5" y2="3" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="15" y1="1" x2="21" y2="1" stroke={color} strokeWidth="0.8" strokeLinecap="round" opacity="0.6"/>
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Pages whose hero is light — navbar must show dark text from the start
  const lightHeroPages = ['/about', '/contact']
  const forceDark = lightHeroPages.includes(location.pathname)

  const isLight = scrolled || forceDark
  const textColor = isLight ? 'text-chocolate' : 'text-ivory'
  const subColor  = isLight ? 'text-gold'      : 'text-blush/80'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: (scrolled || forceDark) ? 'rgba(253,246,238,0.97)' : 'transparent',
          backdropFilter: (scrolled || forceDark) ? 'blur(16px)' : 'none',
          borderBottom: (scrolled || forceDark) ? '1px solid rgba(191,161,106,0.18)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* ── LOGO ── */}
            <Link to="/" className="flex items-center gap-3.5 group">
              <AmphoraLogo color={isLight ? '#D4622A' : '#FDF6EE'} size={22} />
              <div className="flex flex-col">
                <span className={`font-cormorant font-light tracking-[0.22em] text-[17px] leading-none transition-colors duration-300 ${textColor}`}>
                  AMPHORA
                </span>
                <span className={`font-jost text-[8.5px] tracking-[0.35em] uppercase leading-none mt-[3px] transition-colors duration-300 ${subColor}`}>
                  Bakery · Est. 1985
                </span>
              </div>
            </Link>

            {/* ── CENTER NAV (desktop) ── */}
            <div className="hidden md:flex items-center gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-jost text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 relative group ${textColor} ${
                    location.pathname === link.path ? 'text-rust' : 'hover:text-rust'
                  }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-rust transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              ))}
            </div>

            {/* ── RIGHT (desktop) ── */}
            <div className="hidden md:flex items-center gap-5">
              <Link
                to="/contact"
                className={`font-jost text-[11px] tracking-[0.18em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                  scrolled
                    ? 'border-chocolate text-chocolate hover:bg-chocolate hover:text-ivory'
                    : 'border-ivory/70 text-ivory hover:bg-ivory hover:text-chocolate'
                }`}
              >
                Request a Quote
              </Link>
            </div>

            {/* ── MOBILE HAMBURGER ── */}
            <button
              className={`md:hidden p-2 transition-colors ${textColor}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── FULL-SCREEN MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 bg-chocolate flex flex-col"
          >
            {/* Mobile menu header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <AmphoraLogo color="#FDF6EE" size={20} />
                <div>
                  <div className="font-cormorant font-light text-ivory tracking-[0.22em] text-base leading-none">AMPHORA</div>
                  <div className="font-jost text-[8px] tracking-[0.3em] text-gold/80 uppercase leading-none mt-1">Bakery · Est. 1985</div>
                </div>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-ivory/60 hover:text-ivory transition-colors p-1">
                <X size={24} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-col justify-center px-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.35 }}
                >
                  <Link
                    to={link.path}
                    className={`block font-cormorant font-light text-[46px] leading-tight text-ivory py-2 border-b border-white/8 transition-colors hover:text-rust ${
                      location.pathname === link.path ? 'text-rust' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <Link
                  to="/contact"
                  className="inline-block font-jost text-xs tracking-[0.2em] uppercase px-7 py-3 border border-ivory/50 text-ivory hover:bg-ivory hover:text-chocolate transition-all duration-300"
                >
                  Request a Quote
                </Link>
              </motion.div>
            </div>

            {/* Social */}
            <div className="px-8 pb-10 flex items-center gap-5 border-t border-white/10 pt-6">
              <span className="font-jost text-[9px] text-ivory/30 tracking-widest uppercase mr-2">Follow</span>
              {[
                { Icon: Instagram, href: 'https://instagram.com/amphora_bakery' },
                { Icon: Facebook, href: 'https://facebook.com/amphorabakery' },
                { Icon: Twitter, href: 'https://twitter.com/amphorabakery' },
              ].map(({ Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer"
                  className="text-ivory/40 hover:text-rust transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
