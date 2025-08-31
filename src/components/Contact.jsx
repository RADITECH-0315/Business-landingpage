import { useState } from 'react'
import { Mail, MapPin, Clock } from 'lucide-react'


export default function Contact(){
const [status, setStatus] = useState('idle')
async function onSubmit(e){
e.preventDefault(); setStatus('loading')
const body = new FormData(e.currentTarget)
try{
const res = await fetch('https://formspree.io/f/yourFormId', { method: 'POST', headers: { Accept: 'application/json' }, body })
const data = await res.json(); setStatus(data.ok || res.ok ? 'success' : 'error')
}catch{ setStatus('error') }
}
return (
<section id="contact" className="section bg-slate-50">
<div className="container-default grid gap-8 md:grid-cols-2">
<div>
<h2 className="text-3xl font-semibold">Contact</h2>
<p className="mt-2 text-slate-600">Tell us about your project. <span className="font-medium">We usually reply within 24 hours.</span></p>
<ul className="mt-6 space-y-3 text-sm text-slate-700">
<li className="flex items-center gap-2"><Mail size={18}/> <strong>hello@raditech.dev</strong></li>
<li className="flex items-center gap-2"><MapPin size={18}/> Chennai, India</li>
<li className="flex items-center gap-2"><Clock size={18}/> Response time: ~4–8 hours</li>
</ul>
</div>
<form onSubmit={onSubmit} className="card p-6" aria-label="Contact form">
<div className="grid gap-4">
<div>
<label className="text-sm font-medium">Name</label>
<input name="name" required className="mt-1 block w-full rounded-lg border-slate-300 focus:border-brand-emerald focus:ring-brand-emerald" placeholder="Your name"/>
</div>
<div>
<label className="text-sm font-medium">Email</label>
<input name="email" type="email" required className="mt-1 block w-full rounded-lg border-slate-300 focus:border-brand-emerald focus:ring-brand-emerald" placeholder="you@example.com"/>
</div>
<input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />
<div>
<label className="text-sm font-medium">Message</label>
<textarea name="message" rows="5" required className="mt-1 block w-full rounded-lg border-slate-300 focus:border-brand-emerald focus:ring-brand-emerald" placeholder="Tell us about your project..."/>
</div>
<button disabled={status==='loading' || status==='success'} className="btn btn-primary justify-center">
{status==='loading' ? 'Sending…' : status==='success' ? 'Sent ✓' : 'Send Message'}
</button>
{status==='error' && <p className="text-sm text-red-600">Something went wrong. Please retry or email us directly.</p>}
</div>
</form>
</div>
</section>
)
}