export default function MarqueeStrip() {
  const text = '✦ Custom Cakes ✦ Wedding Cakes ✦ Macarons ✦ Pastries ✦ Dessert Tables ✦ Cake Pops ✦ Seasonal Collections ✦ Cake Decorating Classes ✦ Herndon, VA ✦ 35 Years of Excellence '

  return (
    <div className="bg-chocolate overflow-hidden py-4 select-none">
      <div className="marquee-inner">
        {[...Array(2)].map((_, i) => (
          <span
            key={i}
            className="font-cormorant italic text-gold text-lg tracking-wider whitespace-nowrap px-4"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
