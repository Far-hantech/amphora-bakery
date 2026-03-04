import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BotanicalDecor from '../components/BotanicalDecor'

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const timeline = [
  {
    year: 'Est. 1985',
    title: 'A Dream is Born',
    desc: 'Amphora Bakery opens its doors in Northern Virginia, bringing the artistry of European patisserie tradition to the DC metro area. From day one, every creation is made by hand with passion.',
  },
  {
    year: 'Growing Legacy',
    title: 'From Neighborhood to Destination',
    desc: 'Expanding from a beloved neighborhood spot to a regional destination for custom cakes, couture desserts, and full wedding catering. Word spreads — Amphora is something special.',
  },
  {
    year: 'National Recognition',
    title: 'Awards & Acclaim',
    desc: "VIP commissions, national press features in Washingtonian, The Knot, Style Me Pretty, and WeddingWire. Partnerships with Hilton and recognition as one of NoVA's finest patisseries.",
  },
  {
    year: 'Today',
    title: '35+ Years Strong',
    desc: 'Still handcrafting every creation with the same passion as day one. Two stories, chandeliers, a loft viewing area, café seating — and the same dedication to European artistry that started it all.',
  },
]

const offerings = [
  { icon: '🎂', label: 'Custom Cakes' },
  { icon: '💍', label: 'Wedding Cakes' },
  { icon: '🥐', label: 'European Pastries' },
  { icon: '🫐', label: 'Seasonal Collections' },
  { icon: '🎓', label: 'Decorating Classes' },
  { icon: '🎉', label: 'Private Parties' },
  { icon: '🚚', label: 'DoorDash & Uber Eats' },
  { icon: '🏪', label: 'Wholesale' },
]

const experiences = [
  {
    img: '/images/10.webp',
    title: 'A Space as Beautiful as Our Creations',
    desc: 'Two stories of warm brick walls, crystal chandeliers, and the sweet aroma of fresh-baked pastries. Our Herndon bakery is an experience in itself.',
  },
  {
    img: '/images/d1.webp',
    title: 'Watch Our Chefs Work Their Magic',
    desc: 'The loft viewing area lets you watch our master bakers and pastry chefs at work — piping, sculpting, and bringing edible art to life.',
  },
  {
    img: '/images/d4.webp',
    title: 'Stay a While, Enjoy a Treat',
    desc: 'Pull up a chair in our café seating area with a fresh cappuccino and a macaron. Free WiFi, warm atmosphere — your sweet escape in Herndon.',
  },
  {
    img: '/images/d6.webp',
    title: 'Vegan & Specialty Options',
    desc: 'We believe everyone deserves exceptional desserts. Our chefs craft vegan and specialty dietary options with the same artistry as every creation.',
  },
]

export default function About() {
  return (
    <div className="bg-ivory min-h-screen overflow-hidden">
      {/* Hero — ivory split: text left, image right */}
      <section className="relative pt-20 pb-0 bg-ivory linen-texture overflow-hidden">
        <BotanicalDecor />
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">

            {/* LEFT — text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center py-16 lg:py-24 pr-0 lg:pr-16 order-2 lg:order-1 relative z-10"
            >
              <span className="font-fell italic text-rust/80 text-sm tracking-widest">Our Story</span>
              <h1
                className="font-cormorant italic font-light text-chocolate leading-tight mt-3"
                style={{ fontSize: 'clamp(52px, 6vw, 88px)' }}
              >
                35 Years of<br />
                <span className="text-rust">Sweet Craft</span>
              </h1>
              <div className="h-px w-12 bg-gold/40 my-7" />
              <p className="font-jost font-light text-chocolate/65 text-base leading-relaxed max-w-md">
                A European-style patisserie born in Herndon, built on passion, perfected over decades. More than a bakery — a legacy of handcrafted excellence.
              </p>
              <div className="flex gap-8 mt-10">
                {[
                  ['35+', 'Years of Service'],
                  ['1000s', 'Cakes Created'],
                  ['NoVA', 'Award Winner'],
                ].map(([val, label]) => (
                  <div key={label}>
                    <div className="font-cormorant italic text-rust text-3xl">{val}</div>
                    <div className="font-jost text-[9px] text-chocolate/40 uppercase tracking-widest mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2 h-64 sm:h-80 lg:h-auto overflow-hidden"
            >
              <img
                src="/images/d2.webp"
                alt="Amphora Bakery"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=900' }}
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-8 bg-chocolate">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-fell italic text-gold text-sm tracking-widest">How We Got Here</span>
            <h2 className="font-cormorant italic font-light text-ivory text-5xl md:text-7xl mt-3">Our Journey</h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`relative flex items-start gap-8 md:gap-0 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-rust border-2 border-gold -translate-x-1/2 mt-2 flex-shrink-0 z-10" />

                  {/* Content */}
                  <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="font-fell italic text-gold text-sm">{item.year}</span>
                    <h3 className="font-baskerville text-ivory text-xl font-bold mt-1 mb-2">{item.title}</h3>
                    <p className="font-jost text-ivory/65 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Experience */}
      <section className="py-20 px-4 sm:px-8 bg-ivory">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">Come Visit</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-7xl mt-3">The Amphora Experience</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex gap-6 items-start ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden flex-shrink-0">
                  <img
                    src={exp.img}
                    alt={exp.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=400' }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-baskerville text-chocolate text-lg font-bold leading-snug">{exp.title}</h3>
                  <p className="font-jost text-chocolate/65 text-sm mt-2 leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-20 px-4 sm:px-8 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">Everything We Do</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-7xl mt-3">What We Offer</h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {offerings.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center gap-3 p-6 bg-ivory rounded-2xl border border-gold/20 text-center hover:border-rust/30 hover:shadow-md transition-all"
              >
                <span className="text-3xl">{item.icon}</span>
                <span className="font-jost text-sm text-chocolate font-medium leading-snug">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="py-16 px-4 sm:px-8 bg-chocolate">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="font-cormorant italic font-light text-ivory text-4xl md:text-5xl">Are you a business?</h2>
            <p className="font-jost text-ivory/70 text-base mt-4 mb-8">We offer wholesale partnerships for restaurants, hotels, and catering companies. Premium European-style pastries at scale.</p>
            <Link
              to="/contact"
              className="inline-block font-jost text-sm px-8 py-3.5 bg-gold text-chocolate rounded-full hover:bg-ivory transition-all hover:scale-105 tracking-wider"
            >
              Inquire About Wholesale
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
