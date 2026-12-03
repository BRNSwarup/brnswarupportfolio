import React, { useState } from 'react';

export default function Navbar({ navLinks, brand = 'BRNSWARUP', email = 'bswarup2222@gmail.com' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/75 backdrop-blur-md border-b border-black/10 shadow-[0_4px_24px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.85)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#home" className="shrink-0 text-lg sm:text-xl lg:text-2xl font-black tracking-tighter uppercase text-black">
          {brand}
        </a>

        <div className="hidden md:flex items-center gap-6 lg:gap-10 text-xs lg:text-[13px] font-bold uppercase tracking-[0.18em] text-black/60">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap transition-colors ${
                link.active ? 'text-black border-b-2 border-black pb-1' : 'hover:text-black'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            className="whitespace-nowrap bg-black text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-widest hover:bg-black/80 transition-all"
          >
            get in touch
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/15 text-black hover:bg-black/5 transition-colors"
          >
            {menuOpen ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-black/10 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 px-4 py-4">
          <div className="flex flex-col gap-3 text-xs font-bold uppercase tracking-[0.2em] text-black/70">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  link.active ? 'text-black bg-black/5' : 'hover:text-black hover:bg-black/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
