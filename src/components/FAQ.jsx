import { useState } from 'react'
const Q = [
['How long does it take?', 'First draft in 48–72 hours; launches typically in 1–2 weeks.'],
['Who owns the website?', 'You do — full repo + deployment handover.'],
['Do you provide support?', 'Yes — 30 days included. Ongoing plans available.'],
['What about content?', 'We provide copy guidance and a checklist; you can optionally add copywriting.'],
]
function Item({ q, a }) {
const [open, setOpen] = useState(false)
return (
<div className="border border-slate-200 rounded-xl p-4 bg-white">
<button className="w-full text-left font-medium" aria-expanded={open} onClick={()=>setOpen(!open)}>{q}</button>
{open && <p className="mt-2 text-sm text-slate-600">{a}</p>}
</div>
)
}
export default function FAQ(){
return (
<section className="section">
<div className="container-default">
<h2 className="text-3xl font-semibold">FAQs</h2>
<div className="mt-6 grid gap-4 md:grid-cols-2">
{Q.map(([q,a]) => <Item key={q} q={q} a={a} />)}
</div>
</div>
</section>
)
}