'use client'

import { motion } from 'framer-motion'
import { 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Building2, 
  Wallet, 
  CircleDollarSign 
} from 'lucide-react'

const payments = [
  { icon: <Banknote size={40} />, name: 'Cash Payment' },
  { icon: <CircleDollarSign size={40} />, name: 'UPI / GPay' },
  { icon: <Building2 size={40} />, name: 'Bank Transfer' },
  { icon: <Smartphone size={40} />, name: 'PhonePe' },
  { icon: <Wallet size={40} />, name: 'Paytm' },
  { icon: <CreditCard size={40} />, name: 'Online / Card' },
]

export default function PaymentMethods() {
  return (
    <section className="py-24 bg-beige relative overflow-hidden">
      <div className="container px-5 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase mb-4 font-bold">Financial Convenience</span>
          <h3 className="text-3xl md:text-5xl font-serif text-primary">Flexible <span className="italic text-accent">Payment Solutions</span></h3>
          <div className="w-10 h-[2px] bg-accent mt-6"></div>
        </div>

        {/* Carousel Style for Payments */}
        <div className="relative w-full overflow-hidden py-10">
          <motion.div 
            animate={{ x: [-1200, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-10 whitespace-nowrap"
          >
            {[...payments, ...payments].map((p, i) => (
              <div
                key={i}
                className="inline-flex flex-col items-center justify-center min-w-[280px] p-12 bg-white border border-slate-100 shadow-xl rounded-xl group hover:border-accent transition-all duration-500"
              >
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                  {p.icon}
                </div>
                <span className="text-[12px] tracking-[0.3em] uppercase font-bold text-slate-800">
                  {p.name}
                </span>
              </div>
            ))}
          </motion.div>
          
          {/* Faders */}
          <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-beige to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-beige to-transparent z-10"></div>
        </div>
      </div>
    </section>
  )
}
