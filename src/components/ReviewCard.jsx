import { motion } from 'framer-motion'

export default function ReviewCard({ quote, author, source, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="bg-ivory rounded-2xl border border-gold/25 p-8 relative overflow-hidden"
    >
      {/* Large decorative quote mark */}
      <span
        className="absolute top-4 left-5 font-cormorant text-8xl text-gold/25 leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        "
      </span>
      {/* Stars */}
      <div className="flex gap-1 mb-4 relative z-10">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#BFA16A">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        ))}
      </div>
      <blockquote className="font-cormorant italic text-chocolate text-lg leading-relaxed mb-5 relative z-10">
        "{quote}"
      </blockquote>
      <div className="font-jost text-sm text-chocolate/50 relative z-10">
        — {author}
        {source && <span className="ml-2 text-gold text-xs">{source}</span>}
      </div>
    </motion.div>
  )
}
