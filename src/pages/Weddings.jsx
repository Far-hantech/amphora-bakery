import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ReviewCard from '../components/ReviewCard'
import BadgeRow from '../components/BadgeRow'

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const galleryImages = [
  '/images/d1.webp',
  '/images/d2.webp',
  '/images/3.webp',
  '/images/d4.webp',
  '/images/5.webp',
  '/images/d6.webp',
  '/images/d7.webp',
  '/images/d8.webp',
]

const reviews = [
  {
    quote: 'The cake was BEYOND beautiful. Amphora managed to find cake plates that were a perfect match to our vintage china — nobody else would have thought of that detail.',
    author: 'Verified Guest Review',
    source: '⭐⭐⭐⭐⭐',
  },
  {
    quote: 'Elicia made the process super easy and was incredibly flexible with our last-minute changes. The cake tasted amazing and we received so many compliments from our guests.',
    author: 'WeddingWire Review',
    source: '⭐⭐⭐⭐⭐',
  },
  {
    quote: 'When I walked into the ballroom, the cake looked just like the model we approved in the store. Stunning, perfect, exactly as imagined. I would highly recommend Amphora.',
    author: 'WeddingWire Review',
    source: '⭐⭐⭐⭐⭐',
  },
]

const whyPoints = [
  {
    icon: '💍',
    title: '35 Years of Excellence',
    desc: 'Trusted by Northern Virginia couples for over three decades of breathtaking wedding creations.',
  },
  {
    icon: '🎨',
    title: 'Fully Custom Couture',
    desc: 'Every cake is designed to match your exact vision, colors, style, and flavor preferences.',
  },
  {
    icon: '🍰',
    title: 'Complimentary Tastings',
    desc: 'Sample a variety of flavors and frostings before you commit — the tasting is always on us.',
  },
  {
    icon: '🚚',
    title: 'Full Delivery & Setup',
    desc: 'We deliver, set up, and ensure your cake is absolutely perfect on your big day.',
  },
]

export default function Weddings() {
  return (
    <div className="bg-ivory min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="/images/3.webp"
          alt="Wedding Cake"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blush/40 via-chocolate/50 to-chocolate/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-fell italic text-blush text-sm tracking-[0.2em] mb-6"
          >
            Couture Wedding Cakes · Northern Virginia
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-cormorant italic font-light text-ivory text-6xl md:text-[90px] leading-none"
          >
            Your Wedding.<br />
            <span className="text-blush">Our Masterpiece.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-jost text-ivory/85 text-base md:text-lg mt-8 max-w-2xl mx-auto leading-relaxed"
          >
            Couture wedding cakes handcrafted for Northern Virginia's most beautiful celebrations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-10"
          >
            <Link
              to="/contact"
              className="inline-block font-jost text-sm px-10 py-4 bg-blush text-chocolate rounded-full hover:bg-ivory transition-all duration-300 hover:scale-105 tracking-wider shadow-xl"
            >
              Start Planning Your Cake
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Amphora */}
      <section className="py-24 px-4 sm:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">The Amphora Difference</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-7xl mt-3">Why Choose Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyPoints.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{point.icon}</div>
                <h3 className="font-baskerville text-chocolate text-base font-bold mb-3">{point.title}</h3>
                <p className="font-jost text-chocolate/65 text-sm leading-relaxed">{point.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-4 sm:px-8 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">Our Portfolio</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-7xl mt-3">Wedding Gallery</h2>
          </motion.div>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group relative overflow-hidden rounded-xl break-inside-avoid"
              >
                <img
                  src={img}
                  alt={`Wedding cake ${i + 1}`}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600' }}
                />
                <div className="absolute inset-0 bg-gold/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="font-cormorant italic text-ivory text-xl">View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4 sm:px-8 bg-chocolate">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="font-fell italic text-gold text-sm tracking-widest">What Couples Say</span>
            <h2 className="font-cormorant italic font-light text-ivory text-5xl md:text-7xl mt-3">Real Love Stories</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <ReviewCard key={i} {...r} delay={i * 0.12} />
            ))}
          </div>
        </div>
      </section>

      {/* Badge Row */}
      <section className="py-16 px-4 sm:px-8 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">As Featured In & Recognized By</span>
          </motion.div>
          <BadgeRow />
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-20 px-4 sm:px-8 bg-blush/30">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-6xl leading-tight">
              Let's Create Something<br />Unforgettable
            </h2>
            <p className="font-jost text-chocolate/70 text-base mt-6 leading-relaxed max-w-xl mx-auto">
              Book a complimentary tasting and consultation at our Herndon bakery. Meet our designers, sample our flavors, and begin crafting your dream cake.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link
                to="/contact"
                className="inline-block font-jost text-sm px-10 py-4 bg-rust text-ivory rounded-full hover:bg-chocolate transition-all duration-300 hover:scale-105 tracking-wider"
              >
                Schedule a Tasting
              </Link>
              <a
                href="tel:7039640500"
                className="inline-block font-jost text-sm px-10 py-4 border border-chocolate text-chocolate rounded-full hover:bg-chocolate hover:text-ivory transition-all duration-300 hover:scale-105 tracking-wider"
              >
                Call 703-964-0500
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
