'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'py-4 glass shadow-2xl opacity-100 translate-y-0' : 'py-8 opacity-0 -translate-y-full pointer-events-none'}`}>
      <div className="container px-5 flex justify-between items-center">
        <Link href="/" className="flex flex-col group">
          <span className="text-2xl font-serif tracking-widest uppercase text-primary group-hover:text-accent transition-colors">National</span>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">Interiors</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:text-accent transition-all relative group ${pathname === link.href ? 'text-accent' : 'text-primary'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-accent transition-transform duration-500 origin-right group-hover:origin-left ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
            </Link>
          ))}
          <Link 
            href="/contact" 
            className="px-8 py-3 bg-primary text-white text-[10px] tracking-[0.2em] uppercase hover:bg-accent hover:shadow-xl transition-all duration-500"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[90] flex flex-col items-center justify-center gap-10 transition-all duration-700 md:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-4xl font-serif hover:text-accent transition-colors"
          >
            {link.name}
          </Link>
        ))}
        <button className="absolute top-10 right-10" onClick={() => setIsMobileMenuOpen(false)}>
          <X size={40} />
        </button>
      </div>

      <style jsx>{`
        .glass {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
      `}</style>
    </nav>
  )
}
