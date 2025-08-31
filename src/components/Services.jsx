import { Layout, Code2, Bot, Shield } from 'lucide-react'
const items = [
{ icon: Layout, title: 'Web Design', bullets: ['Clean UI', 'Conversion-focused', 'Brand-aligned'] },
{ icon: Code2, title: 'Web Development', bullets: ['React + Tailwind', 'Mobile Friendly', 'Optimized Code'] },
{ icon: Bot, title: 'AI Integration', bullets: ['Chat & Forms', 'Automation', 'Analytics'] },
{ icon: Shield,title: 'SEO & Security', bullets: ['SEO Optimized', 'Best Practices', 'SSL/HTTPS'] },
]
export default function Services() {
return (
<section id="services" className="section">
<div className="container-default">
<h2 className="text-3xl font-semibold">Services</h2>
<p className="mt-2 text-slate-600">Everything you need to launch and grow.</p>
<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{items.map(({ icon: Icon, title, bullets }) => (
<div key={title} className="card p-6">
<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-emerald/10 to-brand-amber/10">
  {Icon && <Icon />}
</div>
<h3 className="mt-4 font-semibold">{title}</h3>
<ul className="mt-3 space-y-1 text-sm text-slate-600 list-disc list-inside">
{bullets.map(b => <li key={b}>{b}</li>)}
</ul>
</div>
))}
</div>
</div>
</section>
)
}