import { Link } from 'react-router-dom'
import { Phone, ShoppingBag } from 'lucide-react'

export default function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-chocolate flex border-t border-gold/15">
      <a
        href="tel:7039640500"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-ivory font-jost text-[10px] tracking-[0.18em] uppercase border-r border-white/10 hover:bg-rust transition-colors"
      >
        <Phone size={15} />
        Call Now
      </a>
      <Link
        to="/shop"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-ivory font-jost text-[10px] tracking-[0.18em] uppercase hover:bg-rust transition-colors"
      >
        <ShoppingBag size={15} />
        Order Online
      </Link>
    </div>
  )
}
