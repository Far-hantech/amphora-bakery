import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, MapPin, Phone, Clock, ArrowRight } from 'lucide-react'
import MarqueeStrip from '../components/MarqueeStrip'
import CircleGallery from '../components/CircleGallery'
import ProductCard from '../components/ProductCard'
import BotanicalDecor from '../components/BotanicalDecor'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] } },
}

const products = [
  {
    image: '/images/d1.webp',
    category: 'Wedding',
    name: 'Couture Wedding Cake',
    description: 'Every tier a masterpiece. Custom-designed to match your exact vision — flavors, florals, and architecture tailored to your celebration.',
  },
  {
    image: '/images/d2.webp',
    category: 'Cupcakes',
    name: "S'mores Cupcake",
    description: "Graham cracker base, rich chocolate ganache, toasted marshmallow crown. Our signature, available year-round.",
  },
  {
    image: '/images/d7.webp',
    category: 'Cookies',
    name: 'Black & White Cookie',
    description: 'A New York classic, made in Herndon. Soft cake-like cookie with half vanilla, half chocolate glaze.',
  },
  {
    image: '/images/d8.webp',
    category: 'Pastry',
    name: 'Macaron Tower',
    description: 'Authentic French macarons in seasonal flavors — pistachio, raspberry, salted caramel, and more.',
  },
  {
    image: '/images/d9.webp',
    category: 'Events',
    name: 'Dessert Table',
    description: 'Full dessert table styling for weddings, galas, and corporate events. We handle everything.',
  },
  {
    image: '/images/d12.webp',
    category: 'Seasonal',
    name: 'Seasonal Pie',
    description: 'Our rotating seasonal pie selection features the finest local ingredients, baked fresh daily.',
  },
]

export default function Home() {
  return (
    <div className="bg-ivory overflow-hidden">

      {/* ─────────────────────────────────────────────
          HERO — Editorial Split Screen
      ───────────────────────────────────────────── */}
      <section className="min-h-screen flex flex-col lg:flex-row">

        {/* LEFT — text panel */}
        <div className="relative flex flex-col justify-between bg-chocolate lg:w-[46%] px-8 sm:px-14 lg:px-16 pt-36 pb-12 lg:py-0 lg:justify-center overflow-hidden">

          {/* Subtle background texture lines */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, #BFA16A 0px, #BFA16A 1px, transparent 1px, transparent 48px)' }}
          />

          {/* Est. label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute top-24 right-8 lg:top-12 lg:right-12 flex flex-col items-end gap-1"
          >
            <span className="font-jost text-[9px] tracking-[0.3em] text-gold/50 uppercase">Est.</span>
            <span className="font-cormorant text-gold/40 text-2xl font-light leading-none">1985</span>
          </motion.div>

          <div>
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-fell italic text-gold/70 text-sm tracking-[0.18em] mb-8 lg:mb-10"
            >
              European-style patisserie · Herndon, Virginia
            </motion.p>

            {/* Display headline */}
            <div className="overflow-hidden">
              {[
                { text: 'Crafted', delay: 0.45 },
                { text: 'with', delay: 0.56 },
                { text: 'Love.', delay: 0.67, color: 'text-rust' },
              ].map(({ text, delay, color }) => (
                <motion.div
                  key={text}
                  initial={{ y: 90, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`block font-cormorant font-light italic leading-[0.9] text-ivory ${color || ''}`}
                  style={{ fontSize: 'clamp(62px, 7vw, 108px)' }}
                >
                  {text}
                </motion.div>
              ))}
            </div>

            {/* Divider line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7, ease: 'easeOut' }}
              className="w-16 h-px bg-gold/40 origin-left mt-8 mb-6"
            />

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
              className="font-jost font-light text-ivory/55 text-sm leading-relaxed max-w-xs tracking-wide"
            >
              Award-winning custom cakes, wedding couture & European pastries. 35 years of handcrafted excellence.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 mt-10"
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 font-jost text-[11px] tracking-[0.18em] uppercase px-7 py-3.5 bg-rust text-ivory hover:bg-gold transition-colors duration-300"
              >
                Explore Our Creations
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center font-jost text-[11px] tracking-[0.18em] uppercase px-7 py-3.5 border border-ivory/30 text-ivory/80 hover:border-ivory hover:text-ivory transition-all duration-300"
              >
                Request a Cake
              </Link>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-3 mt-16 text-ivory/25"
          >
            <ArrowDown size={14} strokeWidth={1.5} />
            <span className="font-jost text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          </motion.div>
        </div>

        {/* RIGHT — full-bleed image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative lg:flex-1 h-72 sm:h-96 lg:h-screen overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=90&auto=format&fit=crop"
            alt="Amphora Bakery Wedding Cake"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Very subtle warm vignette at edges only */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-chocolate/20 lg:bg-gradient-to-l lg:from-transparent lg:to-chocolate/10" />

          {/* Award badge — flat elegant, not bubbly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="absolute bottom-8 left-6 lg:bottom-12 lg:left-10"
          >
            <div className="bg-chocolate/85 backdrop-blur-sm border border-gold/25 px-5 py-4">
              <div className="font-jost text-[8px] tracking-[0.25em] uppercase text-gold/60 mb-1">Northern Virginia</div>
              <div className="font-cormorant italic text-ivory text-lg leading-none">Award Winning</div>
              <div className="font-jost text-[8px] tracking-[0.2em] uppercase text-ivory/40 mt-1">Patisserie & Custom Cake Studio</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
          MARQUEE
      ───────────────────────────────────────────── */}
      <MarqueeStrip />

      {/* ─────────────────────────────────────────────
          SIGNATURE COLLECTIONS — Circle Gallery
      ───────────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32 px-6 sm:px-10 bg-ivory linen-texture overflow-hidden">
        <BotanicalDecor />
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="font-fell italic text-rust/80 text-sm tracking-widest">What We Make</span>
            <h2 className="font-cormorant italic font-light text-chocolate mt-2 leading-none"
              style={{ fontSize: 'clamp(44px, 5.5vw, 80px)' }}>
              Our Creations
            </h2>
            <div className="flex items-center gap-4 mt-4">
              <div className="h-px w-12 bg-gold/40" />
              <div className="w-1 h-1 bg-rust" />
              <div className="h-px w-12 bg-gold/40" />
            </div>
          </motion.div>
          <CircleGallery />
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          SWEET OBSESSIONS — Product Cards
      ───────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 gap-4"
          >
            <div>
              <span className="font-fell italic text-rust/80 text-sm tracking-widest">Taste & Explore</span>
              <h2 className="font-cormorant italic font-light text-chocolate mt-2 leading-none"
                style={{ fontSize: 'clamp(40px, 5vw, 72px)' }}>
                Sweet Obsessions
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 font-jost text-[10px] tracking-[0.2em] uppercase text-chocolate/60 hover:text-rust transition-colors group"
            >
              View Full Menu
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {products.map((p) => (
              <motion.div key={p.name} variants={fadeUp}>
                <ProductCard {...p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          WEDDING FEATURE — Editorial Split
      ───────────────────────────────────────────── */}
      <section className="flex flex-col lg:flex-row min-h-[580px]">

        {/* LEFT — rust panel with text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-[48%] bg-rust flex flex-col justify-center px-8 sm:px-14 lg:px-16 py-16 lg:py-20"
        >
          <span className="font-fell italic text-ivory/60 text-sm tracking-widest mb-5">Couture Celebrations</span>
          <h2
            className="font-cormorant italic font-light text-ivory leading-tight"
            style={{ fontSize: 'clamp(40px, 4.8vw, 72px)' }}
          >
            Your Dream<br />Wedding Cake<br />Awaits
          </h2>
          <p className="font-jost font-light text-ivory/75 text-sm leading-relaxed mt-6 max-w-sm">
            For over 35 years, Amphora has been the trusted choice for Northern Virginia's most beautiful weddings. From intimate gatherings to grand celebrations, every cake is a couture creation.
          </p>

          {/* Flat label badges — not bubbly pills */}
          <div className="flex flex-wrap gap-2 mt-7 mb-8">
            {['Featured on The Knot', 'WeddingWire Award', 'Style Me Pretty', 'Washingtonian'].map((b) => (
              <span key={b} className="font-jost text-[10px] tracking-wider uppercase px-3 py-1.5 border border-ivory/30 text-ivory/70">
                {b}
              </span>
            ))}
          </div>

          <Link
            to="/weddings"
            className="inline-flex items-center gap-2.5 font-jost text-[11px] tracking-[0.2em] uppercase px-7 py-3.5 bg-ivory text-rust hover:bg-chocolate hover:text-ivory transition-colors duration-300 self-start"
          >
            Explore Wedding Cakes
            <ArrowRight size={13} strokeWidth={1.5} />
          </Link>
        </motion.div>

        {/* RIGHT — full-bleed image, no rounded corners */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="lg:flex-1 h-72 sm:h-96 lg:h-auto overflow-hidden"
        >
          <img
            src="/images/3.webp"
            alt="Wedding Cake"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900' }}
          />
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
          DECORATING CLASSES — Minimal editorial
      ───────────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32 px-6 sm:px-10 bg-ivory linen-texture overflow-hidden">
        <BotanicalDecor />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="max-w-xl">
              <span className="font-fell italic text-rust/80 text-sm tracking-widest">Hands-on Learning</span>
              <h2
                className="font-cormorant italic font-light text-chocolate mt-3 leading-tight"
                style={{ fontSize: 'clamp(36px, 4.5vw, 64px)' }}
              >
                Learn the Art of<br />Cake Decorating
              </h2>
              <div className="h-px w-12 bg-gold/40 my-7" />
              <p className="font-jost font-light text-chocolate/65 text-sm leading-relaxed">
                Our hands-on decorating parties and workshops are perfect for all skill levels — from kids' birthday parties to adult team-building events. Guided by our master pastry chefs.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 font-jost text-[11px] tracking-[0.2em] uppercase px-7 py-3.5 bg-chocolate text-ivory hover:bg-rust transition-colors duration-300 mt-8"
              >
                Book a Class or Party
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          HOURS & LOCATION
      ───────────────────────────────────────────── */}
      <section className="bg-chocolate">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Hours panel */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="px-8 sm:px-14 lg:px-16 py-16 lg:py-20 border-b lg:border-b-0 lg:border-r border-gold/10"
            >
              <span className="font-fell italic text-gold/60 text-sm tracking-widest">Come See Us</span>
              <h2 className="font-cormorant italic font-light text-ivory text-4xl md:text-5xl mt-3 mb-10">Visit the Bakery</h2>

              <div className="space-y-4 mb-10">
                {[
                  ['Monday – Friday', '8:00 AM – 7:00 PM'],
                  ['Saturday', '8:00 AM – 6:00 PM'],
                  ['Sunday', 'CLOSED'],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between items-center border-b border-white/8 pb-4">
                    <span className="font-jost text-ivory/60 text-sm">{day}</span>
                    <span className={`font-jost text-sm ${hours === 'CLOSED' ? 'text-rust' : 'text-gold'}`}>{hours}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-10">
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-gold/60 mt-0.5 flex-shrink-0" />
                  <span className="font-jost text-ivory/55 text-sm">294 Sunset Park Drive, Herndon, VA 20170</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-gold/60 flex-shrink-0" />
                  <a href="tel:7039640500" className="font-jost text-ivory/55 text-sm hover:text-gold transition-colors">703-964-0500</a>
                </div>
              </div>

              <div className="pt-8 border-t border-white/8">
                <p className="font-jost text-[9px] tracking-[0.28em] uppercase text-ivory/30 mb-4">Delivery Partners</p>
                <div className="flex gap-3">
                  {['DoorDash', 'Uber Eats'].map((s) => (
                    <a key={s} href={s === 'DoorDash' ? 'https://doordash.com' : 'https://ubereats.com'}
                      target="_blank" rel="noreferrer"
                      className="font-jost text-[10px] tracking-[0.15em] uppercase py-2.5 px-5 border border-gold/20 text-ivory/50 hover:border-gold/60 hover:text-gold transition-all">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h-72 lg:h-auto min-h-80"
            >
              <iframe
                title="Amphora Bakery Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.8!2d-77.3841!3d38.9696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b64701a4e5b5c7%3A0x1234567890abcdef!2s294%20Sunset%20Park%20Dr%2C%20Herndon%2C%20VA%2020170!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '320px', filter: 'grayscale(20%) contrast(1.05)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          INSTAGRAM FEED
      ───────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 px-6 sm:px-10 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4"
          >
            <div>
              <span className="font-fell italic text-rust/80 text-sm tracking-widest">Follow Along</span>
              <h2 className="font-cormorant italic font-light text-chocolate text-4xl md:text-5xl mt-2">@amphora_bakery</h2>
            </div>
            <a
              href="https://instagram.com/amphora_bakery"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-jost text-[10px] tracking-[0.2em] uppercase text-chocolate/50 hover:text-rust transition-colors group"
            >
              Follow for daily sweets
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
            {['/images/d13.webp', '/images/d14.webp', '/images/d15.webp', '/images/d16.webp', '/images/d9.webp', '/images/d12.webp'].map((img, i) => (
              <motion.a
                key={i}
                href="https://instagram.com/amphora_bakery"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group aspect-square overflow-hidden relative block"
              >
                <img
                  src={img}
                  alt="Amphora Bakery"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' }}
                />
                <div className="absolute inset-0 bg-chocolate/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
