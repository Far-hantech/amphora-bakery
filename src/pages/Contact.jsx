import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react'
import BotanicalDecor from '../components/BotanicalDecor'

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

const hearOptions = ['Facebook', 'Instagram', 'Google', 'Yelp', 'The Knot', 'WeddingWire', 'Friend/Family', 'TripAdvisor', 'Other']
const flavorOptions = ['Vanilla', 'Chocolate', 'Red Velvet', 'Lemon', 'Carrot', 'Funfetti', 'Dulce de Leche', 'Mocha Rum', 'Chocolate Mousse & Amaretto', 'Custom/Other']

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    company: '', heardFrom: '', neededBy: '', servings: '',
    flavor: '', description: '', delivery: 'pickup',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-ivory min-h-screen overflow-hidden">
      {/* Hero — ivory with botanical decor */}
      <section className="relative pt-28 pb-16 px-4 sm:px-8 bg-ivory linen-texture overflow-hidden">
        <BotanicalDecor />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-fell italic text-rust/80 text-sm tracking-widest"
          >
            We'd Love to Hear From You
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="font-cormorant italic font-light text-chocolate leading-tight mt-3"
            style={{ fontSize: 'clamp(52px, 7vw, 88px)' }}
          >
            Let's Create<br />
            <span className="text-rust">Something</span><br />
            Beautiful
          </motion.h1>
        </div>
      </section>

      {/* Three-column info */}
      <section className="py-16 px-4 sm:px-8 bg-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Visit */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-12 h-12 rounded-full bg-rust/10 flex items-center justify-center mx-auto mb-4">
              <MapPin size={22} className="text-rust" />
            </div>
            <h3 className="font-baskerville text-chocolate text-lg font-bold mb-2">Visit Us</h3>
            <p className="font-jost text-chocolate/65 text-sm leading-relaxed">
              294 Sunset Park Drive<br />Herndon, VA 20170
            </p>
            <div className="mt-4 rounded-xl overflow-hidden h-40">
              <iframe
                title="Amphora Bakery Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.8!2d-77.3841!3d38.9696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b64701a4e5b5c7%3A0x1234567890abcdef!2s294%20Sunset%20Park%20Dr%2C%20Herndon%2C%20VA%2020170!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Reach */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="w-12 h-12 rounded-full bg-rust/10 flex items-center justify-center mx-auto mb-4">
              <Phone size={22} className="text-rust" />
            </div>
            <h3 className="font-baskerville text-chocolate text-lg font-bold mb-3">Reach Us</h3>
            <div className="space-y-2">
              <a href="tel:7039640500" className="flex items-center justify-center gap-2 font-jost text-sm text-chocolate/70 hover:text-rust transition-colors">
                <Phone size={14} className="text-rust" />
                703-964-0500
              </a>
              <a href="mailto:amphorabakery@amphoragroup.com" className="flex items-center justify-center gap-2 font-jost text-xs text-chocolate/70 hover:text-rust transition-colors break-all">
                <Mail size={14} className="text-rust flex-shrink-0" />
                amphorabakery@amphoragroup.com
              </a>
            </div>
            <div className="mt-6 flex justify-center gap-4">
              <a href="https://instagram.com/amphora_bakery" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-chocolate/60 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com/amphorabakery" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-chocolate/60 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Facebook size={16} />
              </a>
              <a href="https://twitter.com/amphorabakery" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center text-chocolate/60 hover:bg-rust hover:text-ivory hover:border-rust transition-all">
                <Twitter size={16} />
              </a>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="w-12 h-12 rounded-full bg-rust/10 flex items-center justify-center mx-auto mb-4">
              <Clock size={22} className="text-rust" />
            </div>
            <h3 className="font-baskerville text-chocolate text-lg font-bold mb-3">Hours</h3>
            <div className="space-y-2">
              {[
                ['Mon – Fri', '8:00 AM – 7:00 PM'],
                ['Saturday', '8:00 AM – 6:00 PM'],
                ['Sunday', 'CLOSED'],
              ].map(([day, hours]) => (
                <div key={day} className="flex justify-between gap-4">
                  <span className="font-jost text-sm text-chocolate/60">{day}</span>
                  <span className={`font-jost text-sm font-medium ${hours === 'CLOSED' ? 'text-rust' : 'text-chocolate'}`}>{hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <a href="https://doordash.com" target="_blank" rel="noreferrer"
                className="flex-1 text-center font-jost text-xs py-2.5 bg-chocolate text-ivory rounded-lg hover:bg-rust transition-colors">
                DoorDash
              </a>
              <a href="https://ubereats.com" target="_blank" rel="noreferrer"
                className="flex-1 text-center font-jost text-xs py-2.5 bg-chocolate text-ivory rounded-lg hover:bg-rust transition-colors">
                Uber Eats
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Request Form */}
      <section className="py-20 px-4 sm:px-8 bg-ivory">
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">Start Your Order</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-5xl md:text-6xl mt-3">Request a Quote</h2>
            <p className="font-jost text-chocolate/60 text-sm mt-3 max-w-md mx-auto">
              Fill out the form below and one of our specialists will reach out within 24 hours.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="text-5xl mb-4">🎂</div>
              <h3 className="font-cormorant italic text-chocolate text-4xl mb-3">Thank You!</h3>
              <p className="font-jost text-chocolate/65 text-base">We've received your request and will be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.form
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">First Name *</label>
                  <input
                    name="firstName"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Last Name *</label>
                  <input
                    name="lastName"
                    required
                    value={form.lastName}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="Smith"
                  />
                </div>
              </div>

              {/* Contact row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="jane@email.com"
                  />
                </div>
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="(703) 000-0000"
                  />
                </div>
              </div>

              {/* Company + Heard from */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Company (Optional)</label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">How Did You Hear About Us?</label>
                  <select
                    name="heardFrom"
                    value={form.heardFrom}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                  >
                    <option value="">Select...</option>
                    {hearOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              {/* Date + Servings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Needed By Date *</label>
                  <input
                    type="date"
                    name="neededBy"
                    required
                    value={form.neededBy}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                  />
                </div>
                <div>
                  <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Number of Servings</label>
                  <input
                    type="number"
                    name="servings"
                    value={form.servings}
                    onChange={handleChange}
                    className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                    placeholder="50"
                    min="1"
                  />
                </div>
              </div>

              {/* Flavor */}
              <div>
                <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Preferred Cake Flavor</label>
                <select
                  name="flavor"
                  value={form.flavor}
                  onChange={handleChange}
                  className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors"
                >
                  <option value="">Select a flavor...</option>
                  {flavorOptions.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-1.5">Description & Custom Request</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={5}
                  className="w-full border border-gold/30 bg-cream rounded-xl px-4 py-3 font-jost text-sm text-chocolate focus:outline-none focus:border-rust transition-colors resize-none"
                  placeholder="Tell us about your event, design vision, special requirements..."
                />
              </div>

              {/* Delivery option */}
              <div>
                <label className="font-jost text-xs text-chocolate/60 uppercase tracking-widest block mb-3">Delivery Option</label>
                <div className="flex gap-4">
                  {[
                    { value: 'pickup', label: 'Pick Up (Herndon)' },
                    { value: 'delivery', label: 'Delivery' },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="delivery"
                        value={opt.value}
                        checked={form.delivery === opt.value}
                        onChange={handleChange}
                        className="accent-rust w-4 h-4"
                      />
                      <span className="font-jost text-sm text-chocolate">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-rust text-ivory font-jost font-medium text-sm tracking-widest uppercase rounded-xl hover:bg-chocolate transition-all duration-300 hover:scale-[1.02] shadow-lg"
              >
                Submit Request
              </button>
            </motion.form>
          )}
        </div>
      </section>

      {/* Gift Cards Banner */}
      <section className="py-16 px-4 sm:px-8 bg-chocolate">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="text-3xl mb-4 block">🎁</span>
            <h2 className="font-cormorant italic font-light text-ivory text-4xl md:text-5xl">Give the Gift of Something Sweet</h2>
            <p className="font-jost text-ivory/70 text-base mt-4 mb-8">
              Amphora Gift Cards — available in-store and online. Perfect for every occasion.
            </p>
            <a
              href="mailto:amphorabakery@amphoragroup.com?subject=Gift Card Inquiry"
              className="inline-block font-jost text-sm px-8 py-3.5 bg-gold text-chocolate rounded-full hover:bg-ivory transition-all hover:scale-105 tracking-wider"
            >
              Purchase a Gift Card
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
