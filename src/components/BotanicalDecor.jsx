export default function BotanicalDecor({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Top left wheat stalk */}
      <svg className="absolute top-8 left-4 w-24 h-24 opacity-15" viewBox="0 0 80 120" fill="none">
        <line x1="40" y1="110" x2="40" y2="10" stroke="#BFA16A" strokeWidth="1.5"/>
        <ellipse cx="40" cy="20" rx="6" ry="12" fill="#9BAF8A" opacity="0.8"/>
        <ellipse cx="30" cy="35" rx="5" ry="10" fill="#9BAF8A" opacity="0.7" transform="rotate(-20 30 35)"/>
        <ellipse cx="50" cy="35" rx="5" ry="10" fill="#9BAF8A" opacity="0.7" transform="rotate(20 50 35)"/>
        <ellipse cx="28" cy="52" rx="5" ry="9" fill="#9BAF8A" opacity="0.6" transform="rotate(-25 28 52)"/>
        <ellipse cx="52" cy="52" rx="5" ry="9" fill="#9BAF8A" opacity="0.6" transform="rotate(25 52 52)"/>
        <ellipse cx="30" cy="68" rx="4" ry="8" fill="#9BAF8A" opacity="0.5" transform="rotate(-20 30 68)"/>
        <ellipse cx="50" cy="68" rx="4" ry="8" fill="#9BAF8A" opacity="0.5" transform="rotate(20 50 68)"/>
      </svg>

      {/* Bottom right leaves */}
      <svg className="absolute bottom-6 right-4 w-20 h-20 opacity-12" viewBox="0 0 80 80" fill="none">
        <path d="M40 70 Q20 50 30 20 Q40 10 50 20 Q60 50 40 70Z" fill="#9BAF8A" opacity="0.6"/>
        <path d="M40 70 Q40 40 40 20" stroke="#BFA16A" strokeWidth="1"/>
        <path d="M20 60 Q5 40 20 20 Q30 12 35 22 Q28 42 20 60Z" fill="#9BAF8A" opacity="0.4" transform="rotate(-15 20 40)"/>
        <path d="M60 55 Q75 35 60 15 Q50 7 45 17 Q52 37 60 55Z" fill="#9BAF8A" opacity="0.4" transform="rotate(15 60 35)"/>
      </svg>

      {/* Top right flour dust */}
      <svg className="absolute top-12 right-8 w-16 h-16 opacity-10" viewBox="0 0 60 60" fill="none">
        <circle cx="10" cy="10" r="3" fill="#BFA16A"/>
        <circle cx="25" cy="6" r="2" fill="#BFA16A"/>
        <circle cx="40" cy="12" r="2.5" fill="#BFA16A"/>
        <circle cx="52" cy="5" r="1.5" fill="#BFA16A"/>
        <circle cx="15" cy="25" r="2" fill="#D4622A"/>
        <circle cx="35" cy="28" r="3" fill="#BFA16A"/>
        <circle cx="50" cy="22" r="1.5" fill="#D4622A"/>
        <circle cx="8" cy="40" r="1.5" fill="#BFA16A"/>
        <circle cx="28" cy="45" r="2" fill="#BFA16A"/>
        <circle cx="48" cy="38" r="2.5" fill="#D4622A"/>
      </svg>

      {/* Bottom left leaf sprig */}
      <svg className="absolute bottom-10 left-8 w-16 h-20 opacity-12" viewBox="0 0 60 80" fill="none">
        <line x1="30" y1="75" x2="30" y2="5" stroke="#BFA16A" strokeWidth="1.2"/>
        <path d="M30 55 Q15 48 18 32 Q22 25 28 30 Q25 45 30 55Z" fill="#9BAF8A" opacity="0.7"/>
        <path d="M30 55 Q45 48 42 32 Q38 25 32 30 Q35 45 30 55Z" fill="#9BAF8A" opacity="0.7"/>
        <path d="M30 35 Q18 28 20 16 Q24 9 29 14 Q27 27 30 35Z" fill="#9BAF8A" opacity="0.5"/>
        <path d="M30 35 Q42 28 40 16 Q36 9 31 14 Q33 27 30 35Z" fill="#9BAF8A" opacity="0.5"/>
      </svg>
    </div>
  )
}
