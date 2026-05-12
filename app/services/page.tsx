import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Services from '../components/Services'
import WhatsAppButton from '../components/WhatsAppButton'

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 bg-primary text-white text-center py-20 diamond-bg">
        <h1 className="text-5xl md:text-7xl font-serif">Our <span className="italic text-accent">Specializations</span></h1>
        <p className="mt-6 text-white/60 tracking-[0.2em] uppercase text-xs">Excellence in every detail</p>
      </div>
      <Services />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
