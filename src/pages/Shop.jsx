import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const categories = ['All', 'Cakes', 'Pies', 'Cupcakes', 'Cookies', 'Pastries', 'Macarons', 'Cake Pops', 'Shooters', 'Seasonal']

const allProducts = [
  { category: 'Cakes', name: 'Custom Birthday Cake', image: '/images/d1.webp', description: 'Personalized to your theme, flavors, and design. Our signature birthday cakes are crafted with seasonal buttercreams and hand-painted details.' },
  { category: 'Cakes', name: 'Couture Wedding Cake', image: '/images/3.webp', description: 'Multi-tier masterpieces with hand-crafted sugar flowers, custom architecture, and flavors designed around your love story.' },
  { category: 'Cakes', name: 'Dulce de Leche Cake', image: '/images/d2.webp', description: 'Layers of moist sponge filled with homemade dulce de leche cream, caramel drizzle, and toasted almonds. An Amphora signature.' },
  { category: 'Cakes', name: 'Red Velvet with Cream Cheese', image: '/images/d7.webp', description: 'Classic red velvet layers with our house-made tangy cream cheese frosting. Rich, velvety, and completely irresistible.' },
  { category: 'Cakes', name: 'Chocolate Mousse & Amaretto', image: '/images/d8.webp', description: 'Decadent chocolate mousse filling between almond-kissed sponge, finished with a dark chocolate mirror glaze and almond brittle.' },
  { category: 'Cakes', name: 'Moka and Rum Cake', image: '/images/d9.webp', description: 'Espresso-soaked layers with rum diplomat cream, finished with mocha buttercream rosettes. A European classic, perfected.' },
  { category: 'Pies', name: 'Seasonal Fruit Pie', image: '/images/d12.webp', description: 'Our rotating seasonal pie lineup features the freshest local fruits in a buttery, hand-crimped crust. Ask what is in season today.' },
  { category: 'Cupcakes', name: "S'mores Cupcake", image: '/images/d13.webp', description: "Graham cracker crust, chocolate ganache cake, toasted marshmallow peak. Our most requested cupcake — available year-round." },
  { category: 'Cupcakes', name: 'Seasonal Cupcake Collection', image: '/images/d14.webp', description: 'Rotating holiday and seasonal flavors — from pumpkin spice in fall to strawberry champagne for celebrations.' },
  { category: 'Cookies', name: 'Black & White Cookie', image: '/images/d15.webp', description: 'A New York institution, baked in Herndon. Soft cake-like texture with half vanilla royal icing, half chocolate glaze. A timeless classic.' },
  { category: 'Cookies', name: 'M&M Cookie', image: '/images/d16.webp', description: 'Oversized, chewy, loaded with colorful M&Ms. Perfect for parties, gifts, or just treating yourself on a Tuesday.' },
  { category: 'Pastries', name: 'European Pastry Box', image: '/images/5.webp', description: 'A curated selection of our European-style pastries — croissants, danishes, pain au chocolat — baked fresh every morning.' },
  { category: 'Macarons', name: 'French Macaron Tower', image: '/images/d4.webp', description: 'Authentic French macarons in seasonal flavors: pistachio, raspberry, salted caramel, vanilla bean, and more. Elegant for any occasion.' },
  { category: 'Cake Pops', name: 'Dessert Pops Collection', image: '/images/d6.webp', description: 'Hand-dipped cake pops in seasonal designs. Perfect for party favors, wedding dessert tables, or gifting.' },
  { category: 'Shooters', name: 'Dessert Shooters', image: '/images/d9.webp', description: 'Individual layered dessert shots — tiramisu, mousse, trifle — styled for elegant events and dessert table displays.' },
  { category: 'Seasonal', name: 'Holiday Collection', image: '/images/d8.webp', description: 'Special editions for every season: Easter macarons, St. Patrick\'s Day cakes, Valentine\'s hearts, and winter wonderland creations.' },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory)

  return (
    <div className="bg-ivory min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden flex items-center justify-center">
        <img
          src="/images/10.webp"
          alt="Amphora Shop"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1400' }}
        />
        <div className="absolute inset-0 bg-chocolate/70" />
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-fell italic text-blush text-sm tracking-widest mb-3"
          >
            Herndon, Virginia
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-cormorant italic font-light text-ivory text-6xl md:text-8xl"
          >
            Sweet Perfection
          </motion.h1>
        </div>
      </section>

      {/* Sticky category tabs */}
      <div className="sticky top-16 md:top-20 z-30 bg-ivory/95 backdrop-blur-md border-b border-gold/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 font-jost text-xs px-4 py-2 rounded-full border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-rust border-rust text-ivory'
                    : 'border-chocolate/30 text-chocolate hover:border-rust hover:text-rust'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product grid */}
      <section className="py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <ProductCard {...p} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Order Banner */}
      <section className="relative overflow-hidden">
        <div className="clip-diagonal-both bg-rust py-24 px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="font-cormorant italic font-light text-ivory text-5xl md:text-7xl leading-tight">
                Have a Vision?<br />We'll Bring It to Life.
              </h2>
              <p className="font-jost text-ivory/80 text-base mt-6 max-w-2xl mx-auto leading-relaxed">
                Our master pastry chefs have crafted cakes for VIP clients and award-winning occasions. Tell us your dream — we'll make it reality.
              </p>
              <a
                href="mailto:amphorabakery@amphoragroup.com"
                className="inline-block mt-8 font-jost text-sm px-10 py-4 bg-ivory text-rust rounded-full hover:bg-chocolate hover:text-ivory transition-all duration-300 hover:scale-105 tracking-wider shadow-lg"
              >
                Request a Custom Quote
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className="py-20 px-4 sm:px-8 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-fell italic text-rust text-sm tracking-widest">Limited Time</span>
            <h2 className="font-cormorant italic font-light text-chocolate text-4xl md:text-6xl mt-2">Seasonal Collections</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { title: 'Spring Florals', desc: 'Delicate floral cakes in pastel palettes for spring weddings and celebrations', img: '/images/d13.webp' },
              { title: 'Easter Collection', desc: 'Chocolate eggs, bunny cakes, and spring macarons in festive arrangements', img: '/images/d14.webp' },
              { title: "St. Patrick's Day", desc: 'Shamrock cookies, emerald macarons, and Guinness-infused chocolate cakes', img: '/images/d15.webp' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl overflow-hidden border border-gold/20 bg-ivory shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-baskerville text-chocolate text-lg">{item.title}</h3>
                  <p className="font-jost text-chocolate/60 text-sm mt-2 leading-relaxed">{item.desc}</p>
                  <Link to="/contact" className="inline-block mt-4 font-jost text-xs text-rust border border-rust/30 px-4 py-2 rounded-full hover:bg-rust hover:text-ivory transition-all">
                    Inquire →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
