'use client'

import { motion } from 'framer-motion'

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '8+' },
    { label: 'Projects Completed', value: '500+' },
    { label: 'Happy Clients', value: '450+' },
    { label: 'Expert Craftsmen', value: '25+' },
  ]

  return (
    <section id="about" className="section-padding bg-white overflow-hidden relative">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left: Image composition */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              viewport={{ once: true }}
              className="aspect-[4/5] bg-cover bg-center shadow-[0_30px_60px_rgba(0,0,0,0.1)] relative z-10 border-[15px] border-white"
              style={{ backgroundImage: 'url("/images/kitchen.png")' }}
            >
              {/* Floating accent card */}
              <div className="absolute -bottom-12 -right-12 w-56 h-56 bg-primary flex items-center justify-center p-8 text-white text-center hidden md:flex shadow-2xl diamond-bg">
                <p className="text-sm font-serif tracking-[0.2em] uppercase leading-relaxed">
                  Engineered for <span className="text-accent italic">Perfection</span>
                </p>
              </div>
            </motion.div>
            <div className="absolute -top-12 -left-12 w-full h-full border-[1px] border-accent/30 -z-10 translate-x-6 translate-y-6"></div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col gap-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-accent"></div>
              <span className="text-accent text-xs tracking-[0.4em] uppercase font-bold">Since 2016</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl text-primary font-serif">
              Crafting Spaces That <span className="italic text-accent">Inspire Excellence</span>
            </h2>
            
            <p className="text-lg text-slate-500 leading-relaxed font-light">
              National Interiors is a hallmark of premium interior decoration and UPVC solutions in Kattumannarkoil. We blend architectural precision with authentic luxury.
            </p>
            
            <p className="text-slate-500 text-sm leading-relaxed">
              By partnering with global leaders like Saint Gobain and Hettich, we ensure that every installation is a masterpiece of durability and style. Our customer-centric approach has made us a trusted name across Tamil Nadu.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-12 mt-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <span className="text-5xl font-serif text-primary">{stat.value}</span>
                  <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-bold">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <motion.a 
                href="/about" 
                whileHover={{ x: 10 }}
                className="inline-flex items-center gap-6 group"
              >
                <span className="w-16 h-16 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <span className="text-2xl">→</span>
                </span>
                <span className="text-[11px] tracking-[0.3em] uppercase font-bold text-primary group-hover:text-accent transition-colors">Our Full Story</span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
