'use client'

import { motion } from 'framer-motion'

const brands = [
  { name: 'Saint Gobain', description: 'World Leader in Glass' },
  { name: 'Hettich', description: 'Premium German Fittings' },
  { name: 'AIS', description: 'Innovative Glass Solutions' },
  { name: 'Hafele', description: 'Architectural Hardware' },
  { name: 'Ozone', description: 'Glass Fittings' },
]

export default function Brands() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-y border-slate-100">
      <div className="container px-5 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-accent text-[10px] tracking-[0.5em] uppercase font-bold mb-4">Strategic Partners</span>
          <h3 className="text-3xl md:text-5xl font-serif text-primary">Engineered With <span className="italic text-accent">Excellence</span></h3>
          <div className="w-12 h-[2px] bg-accent mt-6"></div>
        </div>
        
        {/* Continuous Scrolling Row (Carousel style) */}
        <div className="relative w-full overflow-hidden">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap"
          >
            {[...brands, ...brands].map((brand, index) => (
              <div 
                key={index}
                className="inline-flex flex-col items-center justify-center min-w-[300px] p-12 bg-slate-50 border border-slate-100 shadow-sm"
              >
                <span className="text-4xl md:text-5xl font-serif tracking-widest text-primary mb-4 block">
                  {brand.name}
                </span>
                <p className="text-[10px] tracking-[0.3em] uppercase text-accent font-bold">
                  {brand.description}
                </p>
              </div>
            ))}
          </motion.div>
          
          {/* Faders */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-slate-400 italic font-light">
            "Direct integration of world-class premium brands for unmatched durability."
          </p>
        </div>
      </div>
    </section>
  )
}
