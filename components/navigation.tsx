'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  const navLinks = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    // { label: 'Pricing', href: '#pricing' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Team', href: '#team' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-primary/10 bg-background/40 backdrop-blur-xl hover:border-primary/20 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo with Glow */}
          <div className="flex gap-2 items-center justify-center group">
            <img src="/LOGO/z-logo.png" alt="TechCore Logo" className="h-10 md:h-12 w-10 md:w-12" />
            <div className="leading-5 ">
              <div className="text-[5vw] md:text-[1.8vw] pt-[0.8vw] md:pt-[0.6vw] flex flex-row font-bold   text-white group-hover:animate-glow transition-all">
                Zyntex <span className="block pl-[0.6vw] md:pl-[0.3vw] text-transparent font-medium bg-clip-text bg-gradient-to-r from-primary to-cyan-500"> Tech</span>
              </div>
              <div className='text-[3vw] md:text-[0.8vw]  text-white/70'>Tech That Moves You Forward</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-all relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTA Button with Premium Styling */}
          <div className="hidden md:block">
            <button 
              onClick={handleContactClick}
              className="px-6 py-2 text-white bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full font-medium hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <div className={`h-0.5 w-6 bg-foreground transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <div className={`h-0.5 w-6 bg-foreground ${isOpen ? 'opacity-0' : ''}`} />
              <div className={`h-0.5 w-6 bg-foreground transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button 
              onClick={handleContactClick}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
