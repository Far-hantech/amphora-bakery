import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const items = [
  {
    image: '/images/d1.webp',
    label: 'Custom Cakes',
    sub: 'From birthdays to galas',
    path: '/shop',
  },
  {
    image: '/images/d2.webp',
    label: 'Wedding Cakes',
    sub: 'Your perfect centerpiece',
    path: '/weddings',
  },
  {
    image: '/images/d4.webp',
    label: 'Pastries & Treats',
    sub: 'Old world, every morning',
    path: '/shop',
  },
  {
    image: '/images/d6.webp',
    label: 'Seasonal Specials',
    sub: 'Holiday magic, year-round',
    path: '/shop',
  },
]

export default function CircleGallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6 }}
        >
          <Link to={item.path} className="group flex flex-col items-center gap-4">
            <div className="relative">
              {/* Ornate ring border */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 200 200"
              >
                <circle
                  cx="100" cy="100" r="96"
                  stroke="#D4622A"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="6 4"
                  className="transition-all duration-500 group-hover:stroke-gold"
                />
                <circle
                  cx="100" cy="100" r="88"
                  stroke="#BFA16A"
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.5"
                />
              </svg>

              {/* Circle image */}
              <div className="w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden transition-transform duration-500 group-hover:scale-105 relative">
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-rust/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              </div>
            </div>

            {/* Label */}
            <div className="text-center">
              <h3 className="font-baskerville text-chocolate text-sm md:text-base font-bold">{item.label}</h3>
              <p className="font-fell italic text-chocolate/60 text-xs mt-0.5">{item.sub}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
