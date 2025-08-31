// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'


export default function Hero() {
return (
<section className="section hero-bg">
<div className="container-default grid items-center gap-10 md:grid-cols-2">
<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
<span className="badge">Launch in days, not weeks</span>
<h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
We design landing pages that convert visitors into customers.
</h1>
<p className="mt-4 text-slate-600">
Premium React + Tailwind builds that load fast, rank well, and turn traffic into leads.
</p>
<div className="mt-6 flex flex-wrap items-center gap-3">
<a href="#contact" className="btn btn-primary">Get Started <ArrowRight size={18}/></a>
<a href="#work" className="btn btn-outline">See Our Work</a>
</div>
</motion.div>
<motion.img
src="/hero-preview.jpg"
alt="High-end business landing page preview"
loading="lazy"
className="w-full aspect-[4/3] object-cover rounded-2xl ring-1 ring-slate-200"
initial={{ opacity: 0, scale: .98 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: .6, delay: .1 }}
/>
</div>
</section>
)
}