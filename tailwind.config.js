/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms';

export default {
content: ["./index.html", "./src/**/*.{js,jsx}"],
theme: {
extend: {
container: { center: true, padding: "1rem" },
colors: {
brand: { blue: "#0F172A", emerald: "#22C55E", amber: "#F59E0B" } // slate-900 + emerald/amber
},
boxShadow: {
soft: "0 12px 40px rgba(2,6,23,.10)",
glow: "0 0 0 4px rgba(34,197,94,.12)"
},
backgroundImage: {
'radial': 'radial-gradient( circle at 20% 20%, rgba(34,197,94,.15), rgba(15,23,42,.0) 40% ), radial-gradient( circle at 80% 0%, rgba(245,158,11,.15), rgba(15,23,42,.0) 30%)'
}
}
},
plugins: [forms]
}