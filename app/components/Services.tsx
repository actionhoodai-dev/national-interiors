'use client'

import { motion } from 'framer-motion'
import { 
  AppWindow as WindowIcon, 
  DoorClosed, 
  Layout, 
  ChefHat, 
  Layers, 
  Hammer, 
  PencilRuler, 
  Home 
} from 'lucide-react'

const services = [
  {
    title: 'UPVC Windows',
    description: 'High-performance, energy-efficient UPVC window systems with superior insulation.',
    icon: <WindowIcon size={32} />,
  },
  {
    title: 'UPVC Doors',
    description: 'Durable and stylish UPVC doors designed for security and modern aesthetics.',
    icon: <DoorClosed size={32} />,
  },
  {
    title: 'Modular Kitchen',
    description: 'Elegant and functional kitchen solutions using premium Hettich fittings.',
    icon: <ChefHat size={32} />,
  },
  {
    title: 'Aluminium Sliding',
    description: 'Sleek aluminium sliding door systems for seamless indoor-outdoor living.',
    icon: <Layout size={32} />,
  },
  {
    title: 'Wooden Interiors',
    description: 'Bespoke wooden furniture and interior works with premium craftsmanship.',
    icon: <Home size={32} />,
  },
  {
    title: 'Glass Works',
    description: 'Custom toughened glass solutions for partitions, railings, and shower cubicles.',
    icon: <Layers size={32} />,
  },
  {
    title: 'SS Fabrication',
    description: 'High-quality stainless steel fabrication for architectural and industrial needs.',
    icon: <Hammer size={32} />,
  },
  {
    title: 'Interior Design',
    description: 'Comprehensive space planning and modern design for homes and offices.',
    icon: <PencilRuler size={32} />,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-beige relative overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent text-xs tracking-[0.4em] uppercase mb-4 block font-bold">Our Expertise</span>
            <h2 className="text-4xl md:text-7xl text-primary font-serif">Architectural Solutions & <br/><span className="italic text-accent">Luxury Interiors</span></h2>
          </div>
          <p className="max-w-sm text-slate-500 pb-2 text-sm leading-relaxed">
            We provide comprehensive design and fabrication services, integrating premium global brands for unmatched quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group p-12 bg-white shadow-sm border border-slate-100 hover:bg-primary hover:shadow-2xl transition-all duration-700 relative overflow-hidden"
            >
              <div className="text-accent group-hover:text-accent mb-10 transition-transform duration-500 group-hover:scale-110 origin-left">
                {service.icon}
              </div>
              <h3 className="text-2xl mb-6 group-hover:text-white transition-colors duration-500 font-serif">{service.title}</h3>
              <p className="text-sm group-hover:text-white/60 transition-colors duration-500 leading-relaxed">
                {service.description}
              </p>
              
              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
