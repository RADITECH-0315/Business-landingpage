export default function Testimonials() {
const items = [
{ body: 'Great landing page design — boosted our sales by 30%!', author: 'Aarav Kumar', role: 'Owner, Cafe Brew', avatar: 'https://i.pravatar.cc/80?img=12' },
{ body: 'Clean design and fast delivery. Leads started coming in the same week.', author: 'Meera Singh', role: 'Consultant, Consult+', avatar: 'https://i.pravatar.cc/80?img=32' },
]
return (
<section className="section bg-slate-50">
<div className="container-default">
<h2 className="text-3xl font-semibold">Testimonials</h2>
<div className="mt-8 grid gap-6 md:grid-cols-2">
{items.map((t,i) => (
<blockquote key={i} className="card p-6">
<div className="flex items-center gap-3">
<img src={t.avatar} alt="" loading="lazy" className="h-10 w-10 rounded-full"/>
<div className="text-sm">
<div className="font-medium text-slate-800">{t.author}</div>
<div className="text-slate-500">{t.role}</div>
</div>
</div>
<p className="mt-3 text-slate-700">“{t.body}”</p>
</blockquote>
))}
</div>
</div>
</section>
)
}