export default function Portfolio() {
const projects = [
{ title: 'Cafe Brew — Landing', desc: 'Warm aesthetic, menu highlights, booking CTA.', img: '/work-cafe.jpg' },
{ title: 'FitHub Gym — Lead Gen', desc: 'Class schedule, pricing tiers, testimonials.', img: '/work-gym.jpg' },
{ title: 'Consult+ — Agency', desc: 'Lead capture with trust badges and case studies.', img: '/work-consult.jpg' },
]
return (
<section id="work" className="section">
<div className="container-default">
<h2 className="text-3xl font-semibold">Our Work</h2>
<p className="mt-2 text-slate-600">A few styles you can adapt for different niches.</p>
<div className="mt-8 grid gap-6 md:grid-cols-3">
{projects.map(p => (
<article key={p.title} className="card overflow-hidden group">
<img src={p.img} alt={p.title} loading="lazy" className="w-full aspect-[16/10] object-cover transition scale-[1.01] group-hover:scale-105" />
<div className="p-5">
<h3 className="font-medium">{p.title}</h3>
<p className="mt-2 text-sm text-slate-600">{p.desc}</p>
</div>
</article>
))}
</div>
</div>
</section>
)
}