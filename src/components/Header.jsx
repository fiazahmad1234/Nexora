
import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-white/10 bg-[#071b32]/95 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'shadow-xl shadow-black/25' : ''
      }`}
    >
      {/* Top Information Bar */}
      <div className="hidden border-b border-white/[0.07] bg-[#061426] sm:block">
        <div className="mx-auto flex h-8 w-full max-w-[1200px] items-center justify-between px-5">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 whitespace-nowrap text-[11px] font-semibold text-teal-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
              </span>
              24/7 Dispatch Desk Active
            </span>

            <span className="hidden whitespace-nowrap text-[11px] text-slate-400 md:inline">
              48-State Coverage
              <span className="mx-2 text-orange-500">•</span>
              Non-Forced Dispatch
            </span>
          </div>

          <div className="flex items-center gap-4 whitespace-nowrap font-mono text-[11px] text-slate-300">
            <a href="tel:+18005550194" className="transition hover:text-orange-400">
              +1 (800) 555-0194
            </a>

            <span className="text-slate-600">|</span>

            <a
              href="mailto:dispatch@nexoralogistics.com"
              className="transition hover:text-teal-400"
            >
              dispatch@nexoralogistics.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-5">

        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group flex shrink-0 items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-gradient-to-br from-[#0f766e] to-[#071b32] shadow-lg shadow-teal-950/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-orange-400/70">
            <svg width="26" height="26" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path
                d="M9 24V12L17 24V12"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21 15L27 12L25 24L21 21"
                stroke="#f97316"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="leading-none">
            <span className="block whitespace-nowrap text-lg font-extrabold tracking-tight text-white">
              Nexora <span className="text-teal-400">Logistics</span>
            </span>

            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
              Freight Command
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-teal-400/10 text-teal-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}

                {active && (
                  <span className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-orange-500" />
                )}
              </button>
            );
          })}

          {/* Book Load */}
          <div className="ml-3 border-l border-white/10 pl-4">
            <button
              type="button"
              onClick={() => handleNav('book')}
              className={`whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all duration-200 ${
                currentPage === 'book'
                  ? 'bg-orange-600 ring-2 ring-orange-400/30'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:-translate-y-0.5 hover:from-orange-400 hover:to-orange-500'
              }`}
            >
              Book a Load <span className="ml-2">→</span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl text-white transition hover:border-teal-400/50 hover:bg-teal-400/10 md:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#071b32] px-5 pb-6 pt-4 shadow-xl md:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                    active
                      ? 'bg-teal-400/10 text-teal-300 ring-1 ring-teal-400/20'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}

                  {active && (
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleNav('book')}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
            >
              Book a Load <span>→</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
            <a href="tel:+18005550194" className="font-medium hover:text-orange-400">
              +1 (800) 555-0194
            </a>

            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              24/7 Live Desk
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
