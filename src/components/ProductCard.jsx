import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ProductCard({ image, category, name, description, categoryColor = 'text-rust' }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Desktop card — smooth image zoom on hover, text stays still */}
      <div className="hidden md:flex md:flex-col bg-ivory border border-gold/20 overflow-hidden group cursor-default h-full">
        {/* Image area */}
        <div className="h-56 overflow-hidden flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800'
            }}
          />
        </div>

        {/* Content — never moves */}
        <div className="p-5 flex flex-col flex-1">
          <span className={`font-fell italic text-xs ${categoryColor} tracking-wide`}>{category}</span>
          <h3 className="font-baskerville text-chocolate text-base mt-1 leading-snug">{name}</h3>
          <p className="font-jost text-xs text-chocolate/60 leading-relaxed mt-2 flex-1">{description}</p>
          <div className="mt-5 pt-4 border-t border-gold/15 flex items-center justify-between">
            <span className="font-jost text-[9px] uppercase tracking-[0.2em] text-gold/60">Made to Order</span>
            <Link
              to="/contact"
              className="font-jost text-[10px] tracking-[0.18em] uppercase px-4 py-2 bg-rust text-ivory hover:bg-chocolate transition-colors duration-300"
            >
              Add to Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile: simple accordion, no flip */}
      <div className="md:hidden bg-ivory overflow-hidden border border-gold/15">
        <div className="h-48 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800'
            }}
          />
        </div>
        <div className="p-4">
          <span className={`font-fell italic text-xs ${categoryColor}`}>{category}</span>
          <h3 className="font-baskerville text-chocolate text-base mt-1">{name}</h3>
          <button
            onClick={() => setOpen(!open)}
            className="text-[10px] font-jost tracking-widest uppercase text-rust mt-2"
          >
            {open ? '— Hide details' : '+ View details'}
          </button>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <p className="font-jost text-xs text-chocolate/65 mt-2 mb-3 leading-relaxed">{description}</p>
              <Link
                to="/contact"
                className="inline-block font-jost text-[10px] tracking-[0.18em] uppercase px-4 py-2 bg-rust text-ivory hover:bg-chocolate transition-colors"
              >
                Add to Quote
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}
