
import React, { useState, useMemo } from 'react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=85';

const EQUIPMENT_LIST = [
  {
    code: 'DV-53',
    category: 'van',
    title: 'Dry Van (53ft)',
    dispatchFee: '5% / load (or $225/wk)',
    marketRpm: '$2.15 – $2.90 / mi',
    payload: 'Up to 45,000 lbs',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    desc: 'High-volume general and palletized freight across regional and OTR lanes with minimal deadhead.',
  },
  {
    code: 'RF-53',
    category: 'van',
    title: 'Reefer / Cold Chain (53ft)',
    dispatchFee: '5% / load (or $265/wk)',
    marketRpm: '$2.65 – $3.50 / mi',
    payload: '-20°F to +70°F • Food & Pharma',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
    desc: 'Temperature-controlled freight with strict appointment tracking, lumper logs, and detention claims.',
  },
  {
    code: 'FB-48',
    category: 'specialized',
    title: 'Flatbed (48ft / 53ft)',
    dispatchFee: '6% / load (or $285/wk)',
    marketRpm: '$2.85 – $3.95 / mi',
    payload: 'Up to 48,000 lbs • Steel & Lumber',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    desc: 'Open-deck freight with tarp pay, chain/binder load matching, and route-specific rate negotiation.',
  },
  {
    code: 'SD-53',
    category: 'specialized',
    title: 'Step Deck / Drop Deck',
    dispatchFee: '6% / load (or $295/wk)',
    marketRpm: '$3.05 – $4.15 / mi',
    payload: 'Tall Machinery & Equipment',
    image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=1200&q=80',
    desc: 'Lower deck height for oversized industrial units, lifts, and roll-on cargo with permit coordination.',
  },
  {
    code: 'BX-26',
    category: 'light',
    title: 'Box Truck (26ft Liftgate)',
    dispatchFee: '6% / load (or $195/wk)',
    marketRpm: '$1.85 – $2.60 / mi',
    payload: 'Up to 10,000 lbs • Pallet Jack',
    image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1200&q=80',
    desc: 'Dedicated metro, final-mile, and 300-mile regional lanes with liftgate and inside-delivery pay.',
  },
  {
    code: 'HS-40',
    category: 'light',
    title: 'Hotshot (40ft Gooseneck)',
    dispatchFee: '6% / load (or $215/wk)',
    marketRpm: '$2.30 – $3.20 / mi',
    payload: 'Partial & Full Express Loads',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    desc: 'Time-critical oilfield, auto, and construction freight matched for fast turnaround and strong margins.',
  },
  {
    code: 'PO-00',
    category: 'van',
    title: 'Power Only (Hook & Haul)',
    dispatchFee: '5% / load (or $230/wk)',
    marketRpm: '$1.95 – $2.75 / mi',
    payload: 'Drop-and-Hook Trailer Moves',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    desc: 'Pre-loaded trailer relays, DC shuttles, and intermodal moves designed to maximize daily hours.',
  },
  {
    code: 'CN-53',
    category: 'specialized',
    title: 'Conestoga (Rolling Tarp)',
    dispatchFee: '6% / load (or $300/wk)',
    marketRpm: '$3.00 – $3.90 / mi',
    payload: 'Weather-Sensitive Cargo',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    desc: 'Enclosed flatbed flexibility with fast loading/unloading and premium weather-protected rates.',
  },
  {
    code: 'RG-00',
    category: 'specialized',
    title: 'Lowboy / RGN Heavy Haul',
    dispatchFee: '7% / load (custom quote)',
    marketRpm: '$4.20+ / mi',
    payload: 'Heavy Earthmovers & Escorts',
    image: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    desc: 'Specialized project freight with superload negotiation, escort coordination, and detention defense.',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Equipment (9)' },
  { id: 'van', label: 'Van, Reefer & Power Only' },
  { id: 'specialized', label: 'Flatbed, Step Deck & RGN' },
  { id: 'light', label: 'Box Truck & Hotshot' },
];

const DESK_PERKS = [
  {
    num: '01',
    title: 'Credit & Broker Vetting',
    desc: 'We verify broker payment speed and credit scores before locking any rate confirmation.',
  },
  {
    num: '02',
    title: 'Live Rate Negotiation',
    desc: 'Direct phone negotiation for linehaul, fuel surcharges, tarp pay, and appointment slots.',
  },
  {
    num: '03',
    title: 'Detention & TONU Defense',
    desc: 'Timestamped gate logs and follow-ups to recover detention, layover, and lumper fees.',
  },
  {
    num: '04',
    title: 'POD & Billing Handoff',
    desc: 'Clean invoice packets routed directly to your factoring desk or carrier accounting.',
  },
];

const PLANS = [
  {
    name: 'Single Truck',
    price: '5%',
    unit: '/ load',
    featured: false,
    features: [
      'Dedicated Dispatcher',
      'Rate Negotiation',
      'Broker Setup Packets',
      '24/7 Support',
    ],
    cta: 'Get Started',
    target: 'book',
  },
  {
    name: 'Fleet Plan (3–10 Trucks)',
    price: '4%',
    unit: '/ load',
    featured: true,
    features: [
      'Everything in Single Truck',
      'Priority Lane Planning',
      'Detention & Layover Claims',
      'Weekly Revenue Reports',
    ],
    cta: 'Book Fleet Load',
    target: 'book',
  },
  {
    name: 'Weekly Flat Rate',
    price: '$250',
    unit: '/ truck',
    featured: false,
    features: [
      'Unlimited Load Booking',
      'Invoicing & Factoring Help',
      'Credit Checks on Brokers',
      'Zero Hidden Fees',
    ],
    cta: 'Talk to Sales',
    target: 'contact',
  },
];

export default function ServicesPage({ onNavigate }) {
  const [filter, setFilter] = useState('all');
  const [preview, setPreview] = useState(null);

  const navigate = (page) => {
    if (onNavigate) onNavigate(page);
  };

  const visibleEquipment = useMemo(() => {
    if (filter === 'all') return EQUIPMENT_LIST;
    return EQUIPMENT_LIST.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <main className="overflow-hidden bg-[#f5f8fc] text-[#10243a]">

      {/* ================= HERO SECTION ================= */}
     
{/* ================= HERO SECTION ================= */}
<section className="relative isolate min-h-[580px] overflow-hidden bg-[#075766] py-20 text-white lg:min-h-[650px] lg:py-28">

  {/* Original Truck Background */}
  <div
    className="absolute inset-0 z-0 bg-cover bg-center"
    style={{
      backgroundImage: `url("${HERO_IMAGE}")`,
    }}
  />

  {/* Teal Overlay */}
{/* Teal Overlay - More Visible Truck Image */}
<div className="absolute inset-0 z-[2] bg-gradient-to-br from-[#071b32]/95 via-[#064b5b]/85 to-[#0f766e]/75" />
 {/* Geometric Shapes Like Reference Screenshot */}
  <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">

    {/* Large Right Diagonal Polygon */}
    <div
      className="absolute -right-12 -top-28 h-[650px] w-[260px] rotate-[12deg] bg-[#16b9ad]/20"
      style={{
        clipPath: 'polygon(45% 0, 100% 0, 75% 100%, 0 85%)',
      }}
    />

    {/* Second Right Polygon */}
    <div
      className="absolute right-[17%] top-0 h-full w-[180px] bg-[#25c5b6]/10"
      style={{
        clipPath: 'polygon(50% 0, 100% 0, 45% 100%, 0 70%)',
      }}
    />

    {/* Left Decorative Shape */}
    <div
      className="absolute -left-12 top-10 h-52 w-32 rotate-[8deg] rounded-xl bg-[#32cabb]/15 blur-[2px]"
      style={{
        clipPath: 'polygon(20% 0, 100% 10%, 80% 100%, 0 85%)',
      }}
    />

    {/* Bottom Center Polygon */}
    <div
      className="absolute -bottom-48 left-[35%] h-[350px] w-[220px] rotate-45 bg-[#24bdb0]/10"
      style={{
        clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)',
      }}
    />

    {/* Soft Decorative Glow */}
    <div className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-teal-300/10 blur-[100px]" />

  </div>

  {/* Hero Content */}
  <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">

    <div className="lg:col-span-8">

      <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-teal-100 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-orange-400" />
        Services & Equipment Rates
      </span>

      <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
        Every Truck Class,
        <span className="block text-teal-200">
          Priced for Real Margins.
        </span>
      </h1>

      <div className="mt-6 h-1 w-20 rounded-full bg-orange-500" />

      <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
        Transparent dispatch fees, indicative market RPM ranges, and
        24/7 broker negotiation with zero forced dispatch.
        We help carriers move smarter and grow their business.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">

        <button
          type="button"
          onClick={() => navigate('book')}
          className="rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-400"
        >
          Estimate a Load →
        </button>

        <button
          type="button"
          onClick={() => navigate('contact')}
          className="rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-white hover:bg-white/20"
        >
          Request Onboarding
        </button>

      </div>
    </div>

    {/* Hero Stats */}
    <div className="grid grid-cols-2 gap-4 lg:col-span-4">

      {[
        { value: '9 Classes', label: 'Trucks & Trailers' },
        { value: '4–7%', label: 'Typical Desk Fee' },
        { value: '0 Locks', label: 'Approval First' },
        { value: '24/7', label: 'Live Dispatch' },
      ].map((stat) => (

        <div
          key={stat.label}
          className="rounded-2xl border border-white/20 bg-[#064b5b]/55 p-5 shadow-xl backdrop-blur-lg transition hover:-translate-y-1 hover:border-teal-200/60"
        >
          <div className="font-mono text-xl font-extrabold text-teal-100 sm:text-2xl">
            {stat.value}
          </div>

          <div className="mt-2 text-xs font-medium text-white/80">
            {stat.label}
          </div>
        </div>

      ))}

    </div>
  </div>
</section>


      {/* ================= EQUIPMENT SECTION ================= */}
      <section className="relative bg-[#f5f8fc] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mb-10 flex flex-col gap-6 border-b border-slate-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#0f766e]">
                Equipment Matrix
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#071b32] sm:text-4xl">
                Supported Trucks & Dispatch Pricing
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Explore our supported equipment types and dispatch pricing.
                Find the right service for your trucking operation.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = filter === f.id;

                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`rounded-lg px-3.5 py-2.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#0f766e] text-white shadow-md shadow-teal-900/15'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0f766e] hover:text-[#0f766e]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Equipment Cards */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visibleEquipment.map((item) => (
              <article
                key={item.code}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <button
                  type="button"
                  onClick={() => setPreview(item)}
                  className="relative h-52 w-full overflow-hidden bg-[#071b32] text-left"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = HERO_IMAGE;
                    }}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b32]/90 via-[#071b32]/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-lg border border-teal-400/30 bg-[#071b32]/90 px-3 py-1.5 font-mono text-xs font-bold text-teal-300 backdrop-blur">
                      {item.code}
                    </span>

                    <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                      View Image ↗
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#071b32] transition group-hover:text-[#0f766e]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold text-slate-500">
                      {item.payload}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.desc}
                    </p>

                    {/* Pricing */}
                    <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-[#f5f8fc] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500">
                          Dispatch Rate
                        </span>
                        <span className="text-right text-sm font-extrabold text-[#0f766e]">
                          {item.dispatchFee}
                        </span>
                      </div>

                      <div className="border-t border-slate-200 pt-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium text-slate-500">
                            Indicative RPM
                          </span>
                          <span className="font-mono text-sm font-bold text-[#071b32]">
                            {item.marketRpm}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('book')}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#071b32] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0f766e]"
                  >
                    Book {item.code} Load
                    <span className="text-orange-400">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-slate-500">
            RPM figures are indicative estimates, not guaranteed market rates.
            Actual rates vary by lane, market conditions, equipment and load details.
          </p>
        </div>
      </section>

      {/* ================= BACK OFFICE SECTION ================= */}
      <section className="relative isolate overflow-hidden border-y border-slate-800 bg-[#071b32] py-20 text-white">

        {/* Background Image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=85")',
          }}
        />

        {/* Image Opacity */}
        <div className="absolute inset-0 -z-10 bg-[#071b32]/75" />

        {/* Color Overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071b32]/95 via-[#09233e]/90 to-[#0f766e]/75" />

        {/* Glow */}
        <div className="absolute -right-32 top-0 -z-10 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mb-12 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-teal-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              Back-Office Included
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Every Plan Includes
              <span className="block text-teal-400">
                Full Dispatch Protection.
              </span>
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-orange-500" />

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              More than load booking. Our back-office support helps carriers
              handle broker communication, rate negotiations, documentation
              and payment follow-ups.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DESK_PERKS.map((perk) => (
              <div
                key={perk.num}
                className="group rounded-2xl border border-white/15 bg-[#071b32]/75 p-6 shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-teal-400/50 hover:bg-[#09233e]/90"
              >
                <span className="font-mono text-sm font-extrabold text-orange-400">
                  {perk.num}
                </span>

                <div className="mt-4 h-1 w-10 rounded-full bg-teal-500 transition-all group-hover:w-16" />

                <h3 className="mt-5 text-lg font-bold text-white">
                  {perk.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-white">
                Need dispatch support for your fleet?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Let's discuss your equipment and dispatch requirements.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="shrink-0 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
            >
              Talk to Our Team →
            </button>
          </div>
        </div>
      </section>

      {/* ================= DISPATCH PLANS ================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[2px] text-[#0f766e]">
              Flexible Billing
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-[#071b32] sm:text-4xl">
              Dispatch Plans
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-orange-500" />

            <p className="mt-5 text-sm leading-7 text-slate-600">
              No long-term contracts. Approve every load before we confirm
              with the broker. Choose a dispatch plan that fits your operation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  plan.featured
                    ? 'border-2 border-[#0f766e] shadow-lg shadow-teal-900/10'
                    : 'border border-slate-200 shadow-sm'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-orange-500 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
                    Most Popular
                  </span>
                )}

                <div className="mb-5">
                  <h3 className="text-xl font-extrabold text-[#071b32]">
                    {plan.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-[#0f766e]">
                      {plan.price}
                    </span>
                    <span className="text-sm font-semibold text-slate-500">
                      {plan.unit}
                    </span>
                  </div>
                </div>

                <div className="mb-5 h-px bg-slate-200" />

                <ul className="mb-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-[#0f766e]">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => navigate(plan.target)}
                  className={`w-full rounded-xl py-3.5 text-sm font-bold text-white transition ${
                    plan.featured
                      ? 'bg-[#0f766e] hover:bg-[#0d9488]'
                      : 'bg-[#071b32] hover:bg-[#0f766e]'
                  }`}
                >
                  {plan.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative isolate overflow-hidden bg-[#071b32] py-20 text-white">

        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        />

        <div className="absolute inset-0 -z-10 bg-[#071b32]/80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071b32]/95 via-[#09233e]/90 to-[#0f766e]/75" />

        <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-teal-300">
            Let's Get Moving
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Ready to Move Your
            <span className="block text-teal-400">
              Business Forward?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            Get dependable dispatch support, smarter load planning and
            dedicated assistance for your trucking business.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('book')}
              className="rounded-xl bg-orange-500 px-8 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-400"
            >
              Book a Load →
            </button>

            <button
              type="button"
              onClick={() => navigate('contact')}
              className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur transition hover:border-teal-400 hover:bg-teal-500/20"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>

      {/* ================= IMAGE LIGHTBOX ================= */}
      {preview && (
        <div
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#071b32] text-white shadow-2xl"
          >
            <div className="relative">
              <img
                src={preview.image}
                alt={preview.title}
                className="max-h-[70vh] w-full object-cover"
              />

              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#071b32]/80 text-xl text-white backdrop-blur transition hover:bg-orange-500"
              >
                ×
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
              <div>
                <div className="font-mono text-xs font-bold text-teal-400">
                  {preview.code} • {preview.dispatchFee}
                </div>

                <h3 className="mt-2 text-xl font-extrabold">
                  {preview.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {preview.payload}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setPreview(null);
                  navigate('book');
                }}
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-400"
              >
                Book This Load →
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
