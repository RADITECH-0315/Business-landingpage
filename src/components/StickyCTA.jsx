import { Phone, MessageCircle } from 'lucide-react'
export default function StickyCTA(){
return (
<div className="fixed inset-x-0 bottom-0 z-[60] md:hidden">
<div className="mx-auto max-w-7xl px-4 pb-4">
<div className="rounded-2xl bg-white shadow-[0_8px_30px_rgba(2,6,23,0.15)] border border-slate-200 p-3 flex items-center gap-3">
<a href="#contact" className="btn btn-primary flex-1">Get a Quote</a>
<a href="tel:+919000000000" className="btn btn-outline" aria-label="Call"><Phone size={18}/></a>
<a href="https://wa.me/919000000000" className="btn btn-outline" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18}/></a>
</div>
</div>
</div>
)
}