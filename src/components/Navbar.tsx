import React, { useState, useEffect } from 'react';
import { FileText, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#expertise' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-obsidian-900 focus:text-ivory-50 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-ivory-50/92 backdrop-blur-md border-b border-ivory-200 shadow-[0_1px_12px_rgba(12,24,41,0.06)]'
            : 'bg-ivory-50/80 backdrop-blur-sm border-b border-ivory-200/70'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 md:h-18 flex items-center justify-between gap-6">
          {/* Monogram + Name */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <span className="w-9 h-9 rounded-md bg-obsidian-900 text-brass-300 font-serif font-semibold text-sm flex items-center justify-center tracking-wider border border-obsidian-700 group-hover:bg-obsidian-800 transition-colors">
              RA
            </span>
            <div className="leading-tight">
              <div className="font-serif font-semibold text-obsidian-900 text-base tracking-tight">
                Rakesh Androtula
              </div>
              <div className="text-[11px] font-medium text-ink-500 hidden sm:block">
                Director – Software Engineering
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-ink-500 hover:text-obsidian-900 transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="/Rakesh%20Androtula_Excutive%20Profile.pdf"
              download
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-obsidian-900 hover:bg-obsidian-800 text-ivory-50 rounded-md transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-brass-300" />
              Executive Brief
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-md text-obsidian-900 hover:bg-ivory-100 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-b border-ivory-200 px-6 py-4 space-y-1 shadow-lg"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-ink-700 hover:text-obsidian-900 border-b border-ivory-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="/Rakesh%20Androtula_Excutive%20Profile.pdf"
                download
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide bg-obsidian-900 text-ivory-50 rounded-md"
              >
                <FileText className="w-3.5 h-3.5 text-brass-300" />
                Download Executive Brief (PDF)
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
