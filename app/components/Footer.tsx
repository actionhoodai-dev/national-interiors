'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1120] text-white pt-24 pb-12 overflow-hidden diamond-bg">
      <div className="container px-5 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="col-span-1">
            <Link href="/" className="flex flex-col mb-8 group">
              <span className="text-3xl font-serif tracking-widest uppercase text-white group-hover:text-accent transition-colors">National</span>
              <span className="text-xs tracking-[0.4em] uppercase text-accent font-bold">Interiors</span>
            </Link>
            <p className="text-white/60 text-base leading-relaxed mb-8 max-w-xs">
              Designing and fabricating premium UPVC, Modular Kitchen, and Interior solutions since 2016. Architectural precision in Kattumannarkoil.
            </p>
            <div className="flex gap-4">
              {[
                { name: 'FB', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                { name: 'IG', path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h.01' },
                { name: 'LI', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 2a2 2 0 110 4 2 2 0 010-4z' }
              ].map((social, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={social.path}></path>
                    {social.name === 'IG' && <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent text-xs tracking-[0.4em] uppercase mb-10 font-bold">Explore</h4>
            <ul className="space-y-4 text-base text-white/70">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-accent transition-colors">Portfolio</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Solutions List */}
          <div>
            <h4 className="text-accent text-xs tracking-[0.4em] uppercase mb-10 font-bold">Solutions</h4>
            <ul className="space-y-4 text-base text-white/70">
              <li className="hover:text-accent transition-colors cursor-default">UPVC Windows & Doors</li>
              <li className="hover:text-accent transition-colors cursor-default">Modular Kitchens</li>
              <li className="hover:text-accent transition-colors cursor-default">Aluminium Sliding Doors</li>
              <li className="hover:text-accent transition-colors cursor-default">Toughened Glass Works</li>
              <li className="hover:text-accent transition-colors cursor-default">Wooden Interior Design</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-accent text-xs tracking-[0.4em] uppercase mb-10 font-bold">Contact</h4>
            <ul className="space-y-6 text-base text-white/70">
              <li className="flex gap-4">
                <MapPin size={24} className="text-accent shrink-0" />
                <span className="leading-relaxed">Bajanai Madam Street, Kattumannarkoil, TN – 608301</span>
              </li>
              <li className="flex gap-4">
                <Phone size={24} className="text-accent shrink-0" />
                <span className="font-serif text-lg text-white tracking-widest">+91 79046 45877</span>
              </li>
              <li className="flex gap-4">
                <Mail size={24} className="text-accent shrink-0" />
                <span className="break-all">info@nationalinteriors.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6 text-xs tracking-[0.3em] uppercase text-white/40">
          <p>© 2026 National Interiors. Crafted with Precision.</p>
          <div className="flex gap-10">
            <p>GSTIN: 33BSCPA0284P1ZT</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
