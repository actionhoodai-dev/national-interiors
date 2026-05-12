'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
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
    <>
      {/* Main Navigation Bar */}
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          isScrolled ? 'py-4' : 'py-6'
        } ${
          isScrolled && !isMobileMenuOpen 
            ? 'bg-white/90 backdrop-blur-md shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <div className="container px-5 flex justify-between items-center">
          <Link href="/" className="flex flex-col group z-[110]" onClick={() => setIsMobileMenuOpen(false)}>
            <span className={`text-2xl font-serif tracking-widest uppercase transition-colors ${isMobileMenuOpen ? 'text-white' : (isScrolled ? 'text-primary' : 'text-white')}`}>National</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-accent font-bold">Interiors</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:text-accent transition-all relative group ${
                  pathname === link.href 
                    ? 'text-accent' 
                    : (isScrolled ? 'text-primary' : 'text-white/80')
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-accent transition-transform duration-500 origin-right group-hover:origin-left ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </Link>
            ))}
            <Link 
              href="/contact" 
              className={`px-8 py-3 text-[10px] tracking-[0.2em] uppercase transition-all duration-500 font-bold border ${
                isScrolled 
                  ? 'bg-primary text-white border-primary hover:bg-accent hover:border-accent' 
                  : 'bg-white/10 text-white border-white/20 hover:bg-white hover:text-primary'
              }`}
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`md:hidden z-[110] p-2 transition-colors ${isMobileMenuOpen ? 'text-white' : (isScrolled ? 'text-primary' : 'text-white')}`} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0B1120] z-[90] flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-x-0' 
            : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8 w-full px-5">
          {navLinks.map((link, index) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-3xl font-serif text-white hover:text-accent transition-colors relative group"
              style={{
                transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : '0ms',
                opacity: isMobileMenuOpen ? 1 : 0,
                transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transitionProperty: 'all',
                transitionDuration: '0.5s',
                transitionTimingFunction: 'ease-out'
              }}
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          
          <Link 
            href="/contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 px-12 py-4 bg-accent text-primary text-[11px] tracking-[0.4em] uppercase font-bold hover:bg-white transition-colors duration-300"
            style={{
              transitionDelay: isMobileMenuOpen ? `${navLinks.length * 100}ms` : '0ms',
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              transitionProperty: 'all',
              transitionDuration: '0.5s',
              transitionTimingFunction: 'ease-out'
            }}
          >
            Start Project
          </Link>
        </div>
        
        {/* Diamond Background Pattern inside Menu */}
        <div className="absolute inset-0 diamond-bg opacity-30 -z-10 pointer-events-none"></div>
      </div>
    </>
  )
}
