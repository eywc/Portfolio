import React, { useState } from 'react';
import { ArrowUpRightIcon } from './Icons';

export interface NavbarProps {
  onClaimSpot?: () => void;
}

export function Navbar({ onClaimSpot }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = [
    { label: 'Overview', href: '#home' },
    { label: 'Projects', href: '#series' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 px-8 lg:px-16 z-50 flex items-center justify-between pointer-events-none">
      {/* Left: 48x48 liquid-glass circle with italic serif lowercase "a" for Advik */}
      <div 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="pointer-events-auto w-12 h-12 rounded-full liquid-glass flex items-center justify-center select-none shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-transform"
      >
        <span className="font-heading italic text-3xl leading-none text-white pl-0.5">
          a
        </span>
      </div>

      {/* Center (desktop): liquid-glass pill */}
      <nav className="pointer-events-auto hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1 shadow-2xl">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="px-3 py-2 text-sm font-medium text-white/90 font-body transition-colors hover:text-white rounded-full hover:bg-white/5"
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          onClick={onClaimSpot}
          className="bg-white text-black whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium font-body flex items-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer ml-1"
        >
          <span>Get in Touch</span>
          <ArrowUpRightIcon className="w-4 h-4" />
        </button>
      </nav>

      {/* Right: 48x48 invisible spacer to balance logo (plus mobile toggle on small screens) */}
      <div className="pointer-events-auto flex items-center">
        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-12 h-12 rounded-full liquid-glass flex items-center justify-center text-white text-sm cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop spacer */}
        <div className="hidden md:block w-12 h-12 invisible" aria-hidden="true" />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden fixed inset-x-4 top-20 liquid-glass rounded-3xl p-6 flex flex-col gap-4 shadow-2xl border border-white/10 z-50 backdrop-blur-xl">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-white/90 font-body py-1 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onClaimSpot?.();
            }}
            className="bg-white text-black whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium font-body flex items-center justify-center gap-2 mt-2"
          >
            <span>Get in Touch</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}

if (typeof window !== 'undefined') {
  (window as unknown as { Navbar: typeof Navbar }).Navbar = Navbar;
}
