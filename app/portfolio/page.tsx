import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import WhatsAppButton from '../components/WhatsAppButton'

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 bg-primary text-white text-center py-20 diamond-bg">
        <h1 className="text-5xl md:text-7xl font-serif">Signature <span className="italic text-accent">Gallery</span></h1>
        <p className="mt-6 text-white/60 tracking-[0.2em] uppercase text-xs">A visual showcase of our craftsmanship</p>
      </div>
      <Gallery />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
