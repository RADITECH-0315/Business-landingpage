import { useState } from 'react'
import { Menu, X } from 'lucide-react'


const nav = [
{ href: '#services', label: 'Services' },
{ href: '#about', label: 'About' },
{ href: '#work', label: 'Work' },
{ href: '#pricing', label: 'Pricing' },
{ href: '#contact', label: 'Contact' }
]


export default function Header() {
const [open, setOpen] = useState(false)
return (
<header className="sticky top-0 z-50 border-b border-slate-100 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
<div className="container-default flex h-16 items-center justify-between">
<a href="#" className="font-semibold tracking-tight">RADI TECH</a>
<nav className="hidden md:flex items-center gap-8">
{nav.map(n => (
<a key={n.href} href={n.href} className="text-sm text-slate-700 hover:text-slate-900">{n.label}</a>
))}
<a href="#contact" className="btn btn-primary text-sm">Get a Quote</a>
</nav>
<button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
{open ? <X /> : <Menu />}
</button>
</div>
{open && (
<div className="md:hidden border-t border-slate-100 bg-white">
<div className="container-default py-3 flex flex-col gap-2">
{nav.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2">{n.label}</a>)}
<a href="#contact" className="btn btn-primary">Get a Quote</a>
</div>
</div>
)}
</header>
)
}