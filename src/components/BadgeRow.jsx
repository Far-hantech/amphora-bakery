import { motion } from 'framer-motion'

const badges = [
  { label: 'The Knot', sub: 'Best of Weddings', color: '#D4622A' },
  { label: 'WeddingWire', sub: 'Couples Choice', color: '#BFA16A' },
  { label: 'Style Me\nPretty', sub: 'Featured Vendor', color: '#9BAF8A' },
  { label: 'Washingtonian', sub: 'Top Picks', color: '#D4622A' },
  { label: 'TripAdvisor', sub: 'Certificate of Excellence', color: '#BFA16A' },
]

export default function BadgeRow() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {badges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="flex flex-col items-center gap-1"
        >
          <div
            className="w-20 h-20 rounded-full flex flex-col items-center justify-center border-2 relative"
            style={{ borderColor: badge.color }}
          >
            {/* Inner circle */}
            <div
              className="absolute inset-2 rounded-full opacity-10"
              style={{ background: badge.color }}
            />
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="38" stroke={badge.color} strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5"/>
            </svg>
            <span
              className="font-baskerville text-[9px] font-bold text-center leading-tight relative z-10 px-2 whitespace-pre-line"
              style={{ color: badge.color }}
            >
              {badge.label}
            </span>
          </div>
          <span className="font-jost text-[9px] text-chocolate/50 uppercase tracking-wider text-center max-w-[72px]">{badge.sub}</span>
        </motion.div>
      ))}
    </div>
  )
}
