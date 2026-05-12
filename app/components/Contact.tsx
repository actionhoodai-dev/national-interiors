'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-24">
          {/* Left: Contact Info */}
          <div className="w-full">
            <span className="text-accent text-[11px] tracking-[0.4em] uppercase mb-6 block font-bold">Consultation</span>
            <h2 className="text-4xl md:text-7xl text-primary font-serif mb-16">
              Begin Your <br /><span className="italic text-accent">Transformation</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
              <div className="flex flex-col gap-4">
                <div className="w-10 h-10 border border-accent/20 flex items-center justify-center text-accent">
                  <MapPin size={18} />
                </div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-primary">Location</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Bajanai Madam Street, Kattumannarkoil,<br />Tamil Nadu – 608301, India</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-10 h-10 border border-accent/20 flex items-center justify-center text-accent">
                  <Phone size={18} />
                </div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-primary">Direct Line</h4>
                <p className="text-xl font-serif text-primary">+91 79046 45877</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-10 h-10 border border-accent/20 flex items-center justify-center text-accent">
                  <Clock size={18} />
                </div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-primary">Operational</h4>
                <p className="text-sm text-slate-500">Mon - Sat: 9:00 AM - 8:00 PM</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="w-10 h-10 border border-accent/20 flex items-center justify-center text-accent">
                  <Mail size={18} />
                </div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase font-bold text-primary">Electronic Mail</h4>
                <p className="text-sm text-slate-500">info@nationalinteriors.com</p>
              </div>
            </div>

            {/* GST Section */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-light rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative p-10 bg-[#0B1120] border border-white/10 rounded-lg flex flex-col items-center text-center">
                <span className="text-accent text-[9px] font-bold tracking-[0.5em] uppercase mb-4 px-4 py-1.5 border border-accent/20">Tax Information</span>
                <h4 className="text-white/40 text-[10px] tracking-[0.4em] uppercase mb-6">Official GST Number</h4>
                <div className="w-full flex justify-center">
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-mono text-white tracking-widest bg-white/5 px-6 py-4 rounded border border-white/5 break-all sm:break-normal">
                    33BSCPA0284P1ZT
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <div className="w-8 h-[1px] bg-accent/30"></div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/30">National Interiors Kattumannarkoil</p>
                  <div className="w-8 h-[1px] bg-accent/30"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="relative pt-12 lg:pt-0 w-full">
            <div className="bg-slate-50 p-10 md:p-16 shadow-2xl relative z-10 border border-slate-100 rounded-xl">
              <h3 className="text-3xl font-serif mb-10 text-primary">Inquiry <span className="italic text-accent">Portal</span></h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-slate-300 py-3 outline-none focus:border-accent transition-colors text-sm" />
                  <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-slate-300 py-3 outline-none focus:border-accent transition-colors text-sm" />
                </div>
                <input type="text" placeholder="Subject of Interest" className="w-full bg-transparent border-b border-slate-300 py-3 outline-none focus:border-accent transition-colors text-sm" />
                <textarea rows={4} placeholder="Project Vision" className="text-sm w-full bg-transparent border-b border-slate-300 py-3 outline-none focus:border-accent transition-colors resize-none"></textarea>
                <button className="w-full py-5 bg-primary text-white text-[11px] tracking-[0.4em] uppercase font-bold hover:bg-accent hover:text-primary transition-all duration-500 shadow-2xl">
                  Transmit Request
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google Maps Integration */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative w-full h-[500px] overflow-hidden rounded-2xl shadow-2xl border border-slate-100"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500831.800954601!2d78.97730957343751!3d11.279892999999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54d09a426665b9%3A0xfd8944171093adcc!2sNational%20Interiors!5e0!3m2!1sen!2sin!4v1778591273276!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-1000"
          ></iframe>
          

        </motion.div>
      </div>
    </section>
  )
}
