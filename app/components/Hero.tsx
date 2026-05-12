'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0B1120]">
      {/* Background with cinematic zoom */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("/images/hero.png")',
          animation: 'zoomIn 25s infinite alternate'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/40 to-primary/95"></div>
        <div className="absolute inset-0 architectural-grid opacity-20"></div>
      </div>

      <div className="container relative z-10 px-5 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center mb-8"
          >
            <h1 className="text-7xl md:text-[10rem] text-white font-serif tracking-tight leading-[0.85] mb-6">
              National <br className="md:hidden" /> <span className="italic text-accent">Interiors</span>
            </h1>
            <div className="w-32 h-[3px] bg-accent"></div>
          </motion.div>
          
          <h2 className="text-xl md:text-4xl text-white mb-14 max-w-5xl mx-auto font-light tracking-wide leading-tight">
            Designing Elegant Spaces With <span className="italic text-accent">Precision & Style</span>
          </h2>
          
          <p className="text-white/60 text-sm md:text-base tracking-[0.4em] uppercase mb-14 max-w-2xl mx-auto font-bold">
            Premium UPVC • Modular Kitchen • Luxury Interiors
          </p>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <Link 
              href="/services" 
              className="px-16 py-6 bg-accent text-primary text-[12px] tracking-[0.4em] uppercase font-bold hover:bg-white hover:text-primary transition-all duration-500 shadow-2xl"
            >
              Explore Services
            </Link>
            <Link 
              href="/contact" 
              className="px-16 py-6 border border-white/40 text-white text-[12px] tracking-[0.4em] uppercase font-bold hover:bg-white hover:text-primary transition-all duration-500"
            >
              Start Project
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Info card */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1.5 }}
        className="absolute bottom-20 right-10 hidden lg:block w-[350px] p-[1px] bg-gradient-to-br from-accent to-transparent"
      >
        <div className="p-10 bg-[#0B1120]/80 backdrop-blur-3xl border border-white/5">
          <h3 className="text-white text-2xl font-serif mb-4 italic">Kattumannarkoil's Finest</h3>
          <p className="text-white/50 text-xs leading-relaxed mb-8 font-light">Architectural excellence and premium fabrication since 2016.</p>
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-10 bg-accent"></div>
             <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold">Est. 2016</span>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes zoomIn {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </section>
  )
}
