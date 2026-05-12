'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const portfolioItems = [
  { title: 'Luxury Living Room', category: 'Interior Design', image: '/images/hero.png', size: 'md:col-span-2 md:row-span-2' },
  { title: 'Modern Modular Kitchen', category: 'Modular Kitchen', image: '/images/kitchen.png', size: 'md:col-span-1 md:row-span-1' },
  { title: 'UPVC Sliding Systems', category: 'UPVC Solutions', image: '/images/sliding_door.png', size: 'md:col-span-1 md:row-span-1' },
  { title: 'Architectural Glazing', category: 'Fabrication', image: '/images/hero.png', size: 'md:col-span-1 md:row-span-1' },
  { title: 'Premium Bedroom UPVC', category: 'UPVC Windows', image: '/images/sliding_door.png', size: 'md:col-span-1 md:row-span-1' },
  { title: 'Glass Partition Work', category: 'Glass Works', image: '/images/kitchen.png', size: 'md:col-span-1 md:row-span-1' },
]

export default function Gallery() {
  return (
    <section id="portfolio" className="section-padding bg-primary text-white relative diamond-bg overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-accent text-xs tracking-[0.5em] uppercase mb-6 block font-bold">Signature Excellence</span>
            <h2 className="text-5xl md:text-8xl font-serif leading-tight">Masterpiece <br/><span className="italic text-accent">Gallery</span></h2>
          </div>
          <Link 
            href="/portfolio" 
            className="text-[12px] tracking-[0.4em] uppercase font-bold text-white border-b-2 border-accent pb-3 hover:text-accent transition-all duration-500 mb-4"
          >
            Explore All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 auto-rows-[400px]">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden bg-slate-900 shadow-2xl ${item.size}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2.5s] group-hover:scale-110 ease-out"
                style={{ backgroundImage: `url("${item.image}")` }}
              ></div>
              
              {/* Overlay with content */}
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-700 backdrop-blur-[2px] flex flex-col justify-end p-12">
                <span className="text-accent text-[10px] tracking-[0.6em] uppercase mb-4 block translate-y-6 group-hover:translate-y-0 transition-all duration-700">{item.category}</span>
                <h3 className="text-4xl font-serif translate-y-6 group-hover:translate-y-0 transition-all duration-700 delay-100">{item.title}</h3>
                <div className="w-16 h-[2px] bg-accent mt-8 transform scale-x-0 group-hover:scale-x-100 transition-all duration-1000 origin-left"></div>
              </div>
              
              {/* Corner accent */}
              <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-white/20 group-hover:border-accent transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
