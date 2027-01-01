import React from 'react';

const EQUIPMENT_LINKS = [
  { label: 'Dry Van Dispatch', page: 'services' },
  { label: 'Reefer & Cold Chain', page: 'services' },
  { label: 'Flatbed & Step Deck', page: 'services' },
  { label: 'Box Truck & Hotshot', page: 'services' },
  { label: 'Power Only & RGN', page: 'book' },
];

const PAGE_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'dispatch-glass', label: 'Dispatch Command' },
  { id: 'services', label: 'Services' },
  { id: 'book', label: 'Book a Load' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative overflow-hidden border-t border-[#16344c] bg-[#071b32] text-slate-300">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#0f766e]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#f97316]/5 blur-3xl" />

      {/* Top Dispatch Strip */}
      <div className="relative border-b border-white/10 bg-gradient-to-r from-[#0b2541] via-[#0c3046] to-[#0f766e]/40">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 py-7 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
              </span>
            </span>

            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                Nexora Dispatch Desk is online 24/7
              </p>
              <p className="mt-1 max-w-lg text-xs leading-relaxed text-slate-300">
                Broker vetting, rate negotiation, and POD support across all 48 states.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="rounded-lg bg-[#f97316] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-[#ea580c]"
            >
              Book a Load <span className="ml-1">→</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('dispatch-glass')}
              className="rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-teal-400/50 hover:bg-teal-400/10"
            >
              Dispatch Command
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-14">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group mb-5 flex items-center gap-3 text-left focus:outline-none"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-teal-400/30 bg-white/5 shadow-lg shadow-teal-950/30 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-orange-400/70">
                <img
                  src="/images/logu.png"
                  alt="Nexora Logistics Logo"
                  className="block h-full w-full object-contain"
                />
              </span>

              <span className="leading-none">
                <span className="block text-xl font-extrabold tracking-tight text-white">
                  Nexora <span className="text-teal-400">Logistics</span>
                </span>

                <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                  Freight Command
                </span>
              </span>
            </button>

            <p className="max-w-xs text-sm leading-7 text-slate-400">
              Professional truck dispatching and freight booking services built to maximize your
              revenue per mile with zero forced dispatch.
            </p>

            {/* Reviews */}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b2541] px-4 py-3 text-left shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:border-teal-400/50"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f97316]/10 text-lg text-[#f97316]">
                ★
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-white">4.9 / 5</span>
                  <span className="text-xs tracking-wider text-[#f97316]">★★★★★</span>
                </div>

                <p className="mt-0.5 text-[11px] text-slate-400">
                  340+ Carrier Reviews
                </p>
              </div>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
              <span className="h-4 w-1 rounded-full bg-[#f97316]" />
              Quick Links
            </h4>

            <ul className="space-y-3.5 text-sm">
              {PAGE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="group flex items-center gap-2 text-slate-400 transition hover:translate-x-1 hover:text-teal-300"
                  >
                    <span className="text-[#f97316] opacity-0 transition group-hover:opacity-100">
                      →
                    </span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Equipment */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
              <span className="h-4 w-1 rounded-full bg-[#f97316]" />
              Equipment
            </h4>

            <ul className="space-y-3.5 text-sm">
              {EQUIPMENT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page)}
                    className="group flex items-center gap-2 text-left text-slate-400 transition hover:translate-x-1 hover:text-teal-300"
                  >
                    <span className="text-[#f97316] opacity-0 transition group-hover:opacity-100">
                      →
                    </span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
              <span className="h-4 w-1 rounded-full bg-[#f97316]" />
              Dispatch Desk
            </h4>

            <ul className="space-y-4 text-sm">
              {/* Phone */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-teal-300">
                  ☎
                </span>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Call Us
                  </p>

                  <a
                    href="tel:+18005550194"
                    className="font-mono text-white transition hover:text-teal-300"
                  >
                    +1 (800) 555-0194
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-teal-300">
                  ✉
                </span>

                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Email Us
                  </p>

                  <a
                    href="mailto:dispatch@nexoralogistics.com"
                    className="break-all text-slate-300 transition hover:text-teal-300"
                  >
                    dispatch@nexoralogistics.com
                  </a>
                </div>
              </li>

              {/* Location */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-teal-300">
                  ⌖
                </span>

                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Location
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=420+Commerce+Pkwy+Dallas+TX+75201"
                    target="_blank"
                    rel="noreferrer"
                    className="leading-relaxed text-slate-400 transition hover:text-teal-300"
                  >
                    420 Commerce Pkwy, Dallas, TX 75201
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open 24 Hours / 7 Days
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs sm:flex-row sm:items-center">
          <span className="text-slate-500">
            © 2027 Nexora Logistics. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
            <span className="transition hover:text-teal-300">
              Non-Forced Dispatch
            </span>

            <span className="text-[#f97316]">•</span>

            <span className="transition hover:text-teal-300">
              48-State Coverage
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}