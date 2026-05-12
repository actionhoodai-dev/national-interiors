'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const portfolioItems = [
  { title: 'Luxury Living Room', category: 'Interior Design', image: '/images/hero.png', size: 'col-span-1 sm:col-span-2 md:col-span-2 sm:row-span-2 md:row-span-2' },
  { title: 'Modern Modular Kitchen', category: 'Modular Kitchen', image: '/images/kitchen.png', size: 'col-span-1 md:col-span-1 md:row-span-1' },
  { title: 'UPVC Sliding Systems', category: 'UPVC Solutions', image: '/images/sliding_door.png', size: 'col-span-1 md:col-span-1 md:row-span-1' },
  { title: 'Architectural Glazing', category: 'Fabrication', image: '/images/hero.png', size: 'col-span-1 md:col-span-1 md:row-span-1' },
  { title: 'Premium Bedroom UPVC', category: 'UPVC Windows', image: '/images/sliding_door.png', size: 'col-span-1 md:col-span-1 md:row-span-1' },
  { title: 'Glass Partition Work', category: 'Glass Works', image: '/images/kitchen.png', size: 'col-span-1 sm:col-span-2 md:col-span-1 md:row-span-1' },
]

export default function Gallery() {
  return (
    <section id="portfolio" className="py-20 md:py-32 px-5 bg-primary text-white relative diamond-bg">
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent text-[10px] md:text-xs tracking-[0.5em] uppercase mb-4 md:mb-6 block font-bold">Signature Excellence</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif leading-tight">Masterpiece <br className="hidden sm:block"/><span className="italic text-accent">Gallery</span></h2>
          </div>
          <Link 
            href="/portfolio" 
            className="text-[10px] md:text-[12px] tracking-[0.4em] uppercase font-bold text-white border-b-2 border-accent pb-2 hover:text-accent transition-all duration-500"
          >
            Explore All Projects
          </Link>
        </div>

        {/* Removed overflow-hidden from section to ensure images aren't clipped on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 auto-rows-[300px] md:auto-rows-[400px]">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group relative overflow-hidden bg-slate-900 shadow-2xl rounded-sm ${item.size}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 ease-out"
                style={{ backgroundImage: `url("${item.image}")` }}
              ></div>
              
              {/* Overlay with content - visible slightly on mobile, more pronounced on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-10">
                <span className="text-accent text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.6em] uppercase mb-2 md:mb-4 block transform md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.category}</span>
                <h3 className="text-2xl md:text-4xl font-serif transform md:translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 leading-tight">{item.title}</h3>
                <div className="w-10 md:w-16 h-[2px] bg-accent mt-4 md:mt-8 transform origin-left scale-x-100 md:scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              </div>
              
              {/* Corner accent */}
              <div className="absolute top-4 right-4 md:top-8 md:right-8 w-8 h-8 md:w-12 md:h-12 border-t-2 border-r-2 border-white/20 group-hover:border-accent transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
