import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import About from '../components/About'
import Brands from '../components/Brands'
import WhatsAppButton from '../components/WhatsAppButton'

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 bg-primary text-white text-center py-20 diamond-bg">
        <h1 className="text-5xl md:text-7xl font-serif">Our <span className="italic text-accent">Legacy</span></h1>
        <p className="mt-6 text-white/60 tracking-[0.2em] uppercase text-xs">Since 2016 in Kattumannarkoil</p>
      </div>
      <About />
      <Brands />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
