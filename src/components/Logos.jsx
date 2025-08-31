export default function Logos() {
const logos = ['Acme', 'Nova', 'Pulse', 'Vertex', 'Nimbus', 'Zenith']
return (
<section className="py-10">
<div className="container-default">
<p className="text-center text-sm text-slate-500 mb-6">Trusted by small businesses & startups</p>
<div className="grid grid-cols-3 gap-6 opacity-70 md:grid-cols-6">
{logos.map(l => (
<div key={l} className="flex items-center justify-center rounded-xl border border-slate-100 bg-white py-4">
<span className="text-slate-400 text-sm">{l}</span>
</div>
))}
</div>
</div>
</section>
)
}