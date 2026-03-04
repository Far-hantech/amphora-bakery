import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react'

function AmphoraLogo({ color = '#D4622A', size = 20 }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 36 54" fill="none">
      <path d="M18 3 L22 3 L23.5 6.5 L26 14 C29 21 30 30 28.5 40 C27.5 46 23.5 51 18 51 C12.5 51 8.5 46 7.5 40 C6 30 7 21 10 14 L12.5 6.5 L14 3 Z"
        stroke={color} strokeWidth="1.3" fill="none" strokeLinejoin="round"/>
      <path d="M11 16 Q3 19 3 28 Q3 37 11 37" stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round"/>
      <path d="M25 16 Q33 19 33 28 Q33 37 25 37" stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round"/>
      <line x1="13.5" y1="3" x2="22.5" y2="3" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

const footerLinks = {
  Shop: [
    { label: 'Custom Cakes', path: '/shop' },
    { label: 'Pies', path: '/shop' },
    { label: 'Cupcakes', path: '/shop' },
    { label: 'Cookies', path: '/shop' },
    { label: 'Pastries', path: '/shop' },
    { label: 'Macarons', path: '/shop' },
    { label: 'Cake Pops', path: '/shop' },
    { label: 'Seasonal', path: '/shop' },
  ],
  Occasions: [
    { label: 'Weddings', path: '/weddings' },
    { label: 'Birthdays', path: '/shop' },
    { label: 'Corporate', path: '/contact' },
    { label: 'Dessert Tables', path: '/shop' },
  ],
  Company: [
    { label: 'Our Story', path: '/about' },
    { label: 'Classes & Parties', path: '/contact' },
    { label: 'Wholesale', path: '/contact' },
    { label: 'FAQs', path: '/contact' },
    { label: 'Gift Cards', path: '/contact' },
    { label: 'Join Our Team', path: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ivory border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <AmphoraLogo color="#D4622A" size={20} />
              <div>
                <div className="font-cormorant font-light tracking-[0.22em] text-xl text-chocolate leading-none">AMPHORA</div>
                <div className="font-jost text-[8.5px] tracking-[0.32em] uppercase text-gold/80 leading-none mt-1">Bakery · Est. 1985</div>
              </div>
            </div>
            <p className="font-fell italic text-chocolate/60 text-sm mb-6 leading-relaxed max-w-xs">
              Handcrafted with passion since 1985
            </p>
            <div className="space-y-2 mb-6">
              <div className="flex items-start gap-2 text-sm text-chocolate/80 font-jost">
                <MapPin size={14} className="text-rust mt-0.5 flex-shrink-0" />
                <span>294 Sunset Park Drive, Herndon, VA 20170</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-chocolate/80 font-jost">
                <Phone size={14} className="text-rust flex-shrink-0" />
                <a href="tel:7039640500" className="hover:text-rust transition-colors">703-964-0500</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-chocolate/80 font-jost">
                <Mail size={14} className="text-rust flex-shrink-0" />
                <a href="mailto:amphorabakery@amphoragroup.com" className="hover:text-rust transition-colors text-xs">amphorabakery@amphoragroup.com</a>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="https://instagram.com/amphora_bakery" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-gold/30 flex items-center justify-center text-chocolate/50 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Instagram size={14} />
              </a>
              <a href="https://facebook.com/amphorabakery" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-gold/30 flex items-center justify-center text-chocolate/50 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Facebook size={14} />
              </a>
              <a href="https://twitter.com/amphorabakery" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-gold/30 flex items-center justify-center text-chocolate/50 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-baskerville text-sm text-chocolate font-bold uppercase tracking-widest mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-jost text-sm text-chocolate/65 hover:text-rust transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="bg-chocolate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-jost text-xs text-ivory/60 tracking-wide">
            © 2025 Amphora Bakery · Herndon, Virginia · All Rights Reserved
          </p>
          <div className="flex gap-4">
            <a href="https://doordash.com" target="_blank" rel="noreferrer"
              className="font-jost text-xs text-ivory/60 hover:text-gold transition-colors">DoorDash</a>
            <a href="https://ubereats.com" target="_blank" rel="noreferrer"
              className="font-jost text-xs text-ivory/60 hover:text-gold transition-colors">Uber Eats</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
