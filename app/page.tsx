import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Services from './components/Services'
import About from './components/About'
import Gallery from './components/Gallery'
import PaymentMethods from './components/PaymentMethods'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Brands />
      
      {/* Home page section previews */}
      <div className="bg-beige">
        <Services />
      </div>
      
      <About />
      
      <div className="bg-primary text-white">
        <Gallery />
      </div>
      
      <PaymentMethods />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
