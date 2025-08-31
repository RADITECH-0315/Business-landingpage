export default function About() {
return (
<section id="about" className="section bg-slate-50">
<div className="container-default grid gap-10 md:grid-cols-2">
<img src="/about-team.jpg" alt="Creative business team collaborating" loading="lazy" className="w-full aspect-[16/10] object-cover rounded-2xl ring-1 ring-slate-200" />
<div>
<h2 className="text-3xl font-semibold">About</h2>
<p className="mt-3 text-slate-700">Our mission is to help small businesses look world‑class online and convert more leads with clarity and speed.</p>
<ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc list-inside">
<li>Clean UI & consistent brand</li>
<li>Fast delivery & responsive layouts</li>
<li>Optimized code & SEO best practices</li>
</ul>
</div>
</div>
</section>
)
}