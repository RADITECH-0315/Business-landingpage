export default function Footer(){
return (
<footer className="border-t border-slate-100">
<div className="container-default py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
<nav className="flex gap-6 text-sm text-slate-600">
<a href="#" className="hover:text-slate-900">Home</a>
<a href="#services" className="hover:text-slate-900">Services</a>
<a href="#contact" className="hover:text-slate-900">Contact</a>
</nav>
<div className="flex items-center gap-4 text-sm">
<a href="https://github.com/your-user/your-repo" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
<a href="https://www.linkedin.com/in/your-handle/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
</div>
<p className="text-xs text-slate-500">© {new Date().getFullYear()} RADI TECH. All rights reserved.</p>
</div>
</footer>
)
}