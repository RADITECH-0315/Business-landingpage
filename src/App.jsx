import Header from './components/Header'
import Hero from './components/Hero'
import Logos from './components/Logos'
import Services from './components/Services'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import StickyCTA from './components/StickyCTA'
import Footer from './components/Footer'


export default function App() {
return (
<>
<Header />
<main>
<Hero />
<Logos />
<Services />
<About />
<Portfolio />
<Testimonials />
<Pricing />
<FAQ />
<Contact />
</main>
<StickyCTA />
<Footer />
</>
)
}