import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Contact from '../components/Contact'
import PaymentMethods from '../components/PaymentMethods'
import WhatsAppButton from '../components/WhatsAppButton'

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 bg-primary text-white text-center py-20 diamond-bg">
        <h1 className="text-5xl md:text-7xl font-serif">Get In <span className="italic text-accent">Touch</span></h1>
        <p className="mt-6 text-white/60 tracking-[0.2em] uppercase text-xs">Let's build something beautiful together</p>
      </div>
      <Contact />
      <PaymentMethods />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
