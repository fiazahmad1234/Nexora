
import React, { useState } from 'react';
import { saveSubmission } from '../lib/saveSubmission';

const HERO_BG =
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=80';

const METRICS = [
  { value: '98.6%', label: 'On-Time Delivery' },
  { value: '12.5k+', label: 'Loads Booked' },
  { value: '48', label: 'States Covered' },
  { value: '24/7', label: 'Live Desk' },
];

const CORRIDORS = [
  { lane: 'DAL → ATL', equip: 'Dry Van', rpm: '$2.78/mi', status: 'High Demand' },
  { lane: 'CHI → LAX', equip: 'Reefer', rpm: '$3.35/mi', status: 'Priority' },
  { lane: 'HOU → PHX', equip: 'Flatbed', rpm: '$3.45/mi', status: 'Open' },
  { lane: 'ORD → DTW', equip: 'Box Truck', rpm: '$2.35/mi', status: 'Dedicated' },
];

const CORE_SERVICES = [
  {
    code: '01',
    title: 'Direct Rate Negotiation',
    desc: 'We negotiate linehaul, fuel surcharges, tarp pay, and appointment windows before you commit.',
  },
  {
    code: '02',
    title: 'Broker Credit Vetting',
    desc: 'Every load is checked against credit and payment histories so you avoid slow-pay brokers.',
  },
  {
    code: '03',
    title: 'Detention & TONU Claims',
    desc: 'Timestamped gate logs and follow-ups to recover detention, layover, and truck-ordered-not-used fees.',
  },
  {
    code: '04',
    title: 'POD & Factoring Handoff',
    desc: 'Clean rate confirmations, lumper receipts, and invoice packets routed straight to your factoring desk.',
  },
];

const FLEET_MATRIX = [
  { code: 'DV-53', name: 'Dry Van', spec: 'Up to 45k lbs • General & Palletized', rate: '$2.15–$2.90/mi' },
  { code: 'RF-53', name: 'Reefer', spec: '-20°F to +70°F • Food & Pharma', rate: '$2.65–$3.50/mi' },
  { code: 'FB-48', name: 'Flatbed / Step', spec: 'Steel, Lumber & OD Permits', rate: '$2.85–$3.95/mi' },
  { code: 'BX-26', name: 'Box Truck', spec: 'Liftgate • Final-Mile & Dedicated', rate: '$1.85–$2.60/mi' },
  { code: 'HS-40', name: 'Hotshot', spec: 'Gooseneck • Express & Oilfield', rate: '$2.30–$3.20/mi' },
  { code: 'PO-00', name: 'Power Only', spec: 'Drop-and-Hook • Port & Rail', rate: '$1.95–$2.75/mi' },
  { code: 'CN-53', name: 'Conestoga', spec: 'Rolling Tarp • Weather-Safe', rate: '$3.00–$3.90/mi' },
  { code: 'RG-00', name: 'Lowboy / RGN', spec: 'Heavy Machinery • Escort Ready', rate: '$4.20+/mi' },
];

const PROCESS = [
  { step: '01', title: 'Share Lane & Truck', detail: 'Submit MC, equipment, and preferred corridor in under two minutes.' },
  { step: '02', title: 'Broker Negotiation', detail: 'We vet credit, lock linehaul rates, and secure detention terms.' },
  { step: '03', title: 'Rate Con & Tracking', detail: 'Clean packet delivery, check calls, and appointment protection.' },
  { step: '04', title: 'POD & Settlement', detail: 'Instant billing handoff to your factoring company or direct pay.' },
];

const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    title: '53ft Dry Van Semi',
    meta: 'Dry Van OTR',
  },
  {
    src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
    title: 'Interstate Reefer Rig',
    meta: 'Cold Chain',
  },
  {
    src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    title: 'Distribution Yard Tractor',
    meta: 'Staging & Dock',
  },
  {
    src: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    title: 'Container Chassis Hauler',
    meta: 'Power Only',
  },
  {
    src: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=1200&q=80',
    title: 'Heavy Cargo Transport',
    meta: 'Flatbed & Step',
  },
  {
    src: 'https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80',
    title: 'Fleet Linehaul Convoy',
    meta: '48-State Fleet',
  },
  {
    src: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1200&q=80',
    title: '26ft Box Truck Unit',
    meta: 'Box Truck',
  },
  {
    src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    title: 'Steel & Industrial Hauler',
    meta: 'Flatbed',
  },
  {
    src: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    title: 'Express Pickup & Hotshot',
    meta: 'Hotshot',
  },
  {
    src: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    title: 'Night Corridor Sleeper',
    meta: 'Team OTR',
  },
];

const REVIEWS = [
  {
    author: 'Marcus Hill',
    fleet: 'Owner-Operator • Dry Van',
    quote: 'Cut my deadhead miles nearly in half and stopped leaving detention money on the table.',
    date: '2 weeks ago',
  },
  {
    author: 'Elena Gomez',
    fleet: 'Fleet Manager • 6 Trucks',
    quote: 'Zero forced dispatch. Rate cons arrive clean and their desk actually answers at 2 AM.',
    date: '1 month ago',
  },
  {
    author: 'Tariq Mahmood',
    fleet: 'Box Truck & Hotshot',
    quote: 'Most dispatchers ignore 26ft boxes and hotshots. Nexora keeps both moving with real margins.',
    date: '5 days ago',
  },
  {
    author: 'David Brooks',
    fleet: 'ColdLine Express • Reefer',
    quote: 'Best cold-chain dispatch desk we have used. Lumper receipts and gate logs are spotless.',
    date: '3 weeks ago',
  },
];

const FAQS = [
  {
    q: 'Do you require long-term contracts or forced dispatch?',
    a: 'No. Every load is presented with lane, RPM, and deadhead numbers—you approve before we book.',
  },
  {
    q: 'Which trailers and box/hotshot setups do you cover?',
    a: 'Dry Van, Reefer, Flatbed, Step Deck, 26ft Box Truck, Hotshot, Power Only, Conestoga, and Lowboy/RGN.',
  },
  {
    q: 'How are detention, layover, and TONU handled?',
    a: 'We log gate timestamps on every stop and submit claims directly with broker billing teams.',
  },
  {
    q: 'What do I need for same-day carrier setup?',
    a: 'Active MC authority letter, COI, W-9, and factoring Notice of Assignment if you factor invoices.',
  },
];

const DISPATCH_CALL_GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    title: 'Broker Rate Negotiation Call',
    meta: 'Live Phone Desk',
  },
  {
    src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
    title: 'Driver Check-Calls & Routing',
    meta: '24/7 Dispatch',
  },
  {
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    title: 'Carrier Onboarding & MC Setup',
    meta: 'Direct Support',
  },
  {
    src: 'https://images.unsplash.com/photo-1560264280-88b68371db39?auto=format&fit=crop&w=1200&q=80',
    title: 'Detention & Appointment Follow-Up',
    meta: 'Claims Desk',
  },
  {
    src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
    title: 'Multi-Truck Lane Coordination',
    meta: 'Fleet Control',
  },
  {
    src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    title: 'POD & Factoring Confirmation',
    meta: 'Billing Desk',
  },
];

const fieldCls =
  'w-full rounded-xl border border-white/10 bg-[#071b32] px-3.5 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#14b8a6] focus:ring-2 focus:ring-[#14b8a6]/15';

function GoogleBadge({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-slate-900 shadow-sm">
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
        <path fill="#FBBC05" d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
      </svg>

      {compact ? (
        <span className="text-xs font-bold">
          4.9 <span className="text-[#f97316]">★★★★★</span> (340+)
        </span>
      ) : (
        <div className="text-left leading-tight">
          <div className="flex items-center gap-1 text-xs font-extrabold">
            <span>4.9</span>
            <span className="text-[#f97316]">★★★★★</span>
          </div>
          <div className="text-[10px] font-medium text-slate-500">
            Verified Google Reviews
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage({ onNavigate }) {
  const [lightbox, setLightbox] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [submittedRef, setSubmittedRef] = useState('');

  const [submission, setSubmission] = useState({
    company: '',
    contactName: '',
    phone: '',
    email: '',
    mcNumber: '',
    equipment: 'Dry Van',
    origin: '',
    destination: '',
    notes: '',
  });

 
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const ref = await saveSubmission({
      type: 'dispatch',
      data: submission,
      status: 'New'
    });

    setSubmittedRef(ref);

    setSubmission({
      company: '',
      contactName: '',
      phone: '',
      email: '',
      mcNumber: '',
      equipment: 'Dry Van',
      origin: '',
      destination: '',
      notes: '',
    });

  } catch (error) {
    console.error('Dispatch submission error:', error);
    alert('Unable to submit. Please try again.');
  }
};


  return (
    <div className="min-h-screen bg-[#071b32] text-slate-100">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <img
          src={HERO_BG}
          alt="Nexora Logistics freight truck on open highway"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 -z-10 bg-[#020b16]/65" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071b32]/95 via-[#064b5b]/85 to-[#0f766e]/65" />

        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rotate-45 border border-[#14b8a6]/20 bg-[#14b8a6]/[0.04]" />
          <div className="absolute -right-20 -top-28 h-[400px] w-[400px] rotate-45 border border-[#14b8a6]/15" />
          <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rotate-45 bg-[#0f766e]/10" />
        </div>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:px-0 py-16 lg:grid-cols-12 lg:py-24">

          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#14b8a6]/40 bg-[#0f766e]/20 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#99f6e4] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#f97316]" />
                Nexora Freight Command • 24/7 Dispatch
              </span>

              <GoogleBadge compact />
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Higher-margin freight.{' '}
              <span className="text-[#14b8a6]">Zero forced dispatch.</span>
            </h1>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#f97316]" />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Direct broker negotiation, credit vetting, detention protection, and clean back-office
              billing for Dry Van, Reefer, Flatbed, Box Truck, and Hotshot fleets.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="rounded-xl bg-[#f97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#ea580c]"
              >
                Open Rate Estimator
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="rounded-xl border border-[#14b8a6]/50 bg-[#09233e]/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#14b8a6] hover:bg-[#0f766e]"
              >
                View Equipment Plans
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-7 sm:grid-cols-4">
              {METRICS.map((m) => (
                <div key={m.label}>
                  <div className="text-2xl font-extrabold text-white">{m.value}</div>
                  <div className="mt-1 text-xs text-slate-300">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* DISPATCH FORM */}
          <div id="submit-load" className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#14b8a6]/25 bg-[#071b32]/95 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl"
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#14b8a6]">
                    Fast Dispatch Intake
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold text-white">
                    Submit Load or Setup
                  </h2>
                </div>

                <span className="rounded-lg border border-[#f97316]/20 bg-[#f97316]/10 px-2.5 py-1 text-[11px] font-semibold text-[#fdba74]">
                  ~15m callback
                </span>
              </div>

              {submittedRef && (
                <div className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  Logged under{' '}
                  <span className="font-mono font-bold text-white">{submittedRef}</span>.
                  Dispatcher notified.
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Company / Carrier *"
                  value={submission.company}
                  onChange={(e) => setSubmission({ ...submission, company: e.target.value })}
                  className={fieldCls}
                />

                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={submission.contactName}
                  onChange={(e) => setSubmission({ ...submission, contactName: e.target.value })}
                  className={fieldCls}
                />

                <input
                  type="tel"
                  required
                  placeholder="Phone Number *"
                  value={submission.phone}
                  onChange={(e) => setSubmission({ ...submission, phone: e.target.value })}
                  className={fieldCls}
                />

                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={submission.email}
                  onChange={(e) => setSubmission({ ...submission, email: e.target.value })}
                  className={fieldCls}
                />

                <input
                  type="text"
                  placeholder="MC / USDOT #"
                  value={submission.mcNumber}
                  onChange={(e) => setSubmission({ ...submission, mcNumber: e.target.value })}
                  className={fieldCls}
                />

                <select
                  value={submission.equipment}
                  onChange={(e) => setSubmission({ ...submission, equipment: e.target.value })}
                  className={`${fieldCls} [color-scheme:dark]`}
                >
                  {FLEET_MATRIX.map((eq) => (
                    <option key={eq.code} value={eq.name}>
                      {eq.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  required
                  placeholder="Origin City, ST *"
                  value={submission.origin}
                  onChange={(e) => setSubmission({ ...submission, origin: e.target.value })}
                  className={fieldCls}
                />

                <input
                  type="text"
                  required
                  placeholder="Destination City, ST *"
                  value={submission.destination}
                  onChange={(e) => setSubmission({ ...submission, destination: e.target.value })}
                  className={fieldCls}
                />

                <textarea
                  rows="2"
                  placeholder="Weight, pickup window, target RPM..."
                  value={submission.notes}
                  onChange={(e) => setSubmission({ ...submission, notes: e.target.value })}
                  className={`${fieldCls} sm:col-span-2`}
                />
              </div>

              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-[#f97316] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition hover:bg-[#ea580c]"
              >
                Submit to Dispatch Desk
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* LIVE CORRIDORS */}
      <section className="border-b border-white/10 bg-[#09233e] py-5">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORRIDORS.map((c) => (
            <div
              key={c.lane}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#071b32] px-4 py-3 transition hover:border-[#14b8a6]/50"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#14b8a6]">{c.lane}</div>
                <div className="mt-1 text-xs text-slate-400">{c.equip}</div>
              </div>

              <div className="text-right">
                <div className="font-mono text-sm font-bold text-white">{c.rpm}</div>
                <div className="mt-1 text-[11px] font-semibold text-[#f97316]">{c.status}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="bg-[#f5f8fc] py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f766e]">
              Dispatch Desk
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071b32]">
              Built to protect your RPM and cash flow.
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#f97316]" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((srv) => (
              <div
                key={srv.code}
                className="group rounded-2xl border border-[#dce7ed] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#14b8a6] hover:shadow-xl"
              >
                <span className="inline-flex rounded-lg bg-[#0f766e]/10 px-3 py-1.5 font-mono text-xs font-bold text-[#0f766e]">
                  {srv.code}
                </span>

                <h3 className="mt-4 text-lg font-bold text-[#071b32]">{srv.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc}</p>

                <div className="mt-5 h-1 w-10 rounded-full bg-[#14b8a6] transition-all group-hover:w-16" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENT MATRIX */}
      <section className="border-t border-[#dce7ed] bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f766e]">
                Equipment Coverage
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071b32]">
                Every trailer class, priced transparently.
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#f97316]" />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="w-fit rounded-lg px-3 py-2 text-sm font-bold text-[#0f766e] transition hover:bg-[#0f766e]/10"
            >
              Compare dispatch plans →
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#dce7ed] bg-white shadow-sm">
            <div className="divide-y divide-[#e5edf2]">
              {FLEET_MATRIX.map((row) => (
                <div
                  key={row.code}
                  className="grid grid-cols-1 items-center gap-3 px-6 py-4 transition hover:bg-[#f5f8fc] sm:grid-cols-12"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="rounded-lg bg-[#071b32] px-2.5 py-1.5 font-mono text-xs font-bold text-[#14b8a6]">
                      {row.code}
                    </span>

                    <span className="font-bold text-[#071b32]">{row.name}</span>
                  </div>

                  <div className="text-sm text-slate-600 sm:col-span-5">{row.spec}</div>

                  <div className="flex items-center justify-between sm:col-span-3 sm:justify-end sm:gap-4">
                    <span className="font-mono text-xs font-bold text-[#071b32]">
                      {row.rate}
                    </span>

                    <a
                      href="#submit-load"
                      className="rounded-lg border border-[#0f766e]/30 px-3 py-1.5 text-xs font-bold text-[#0f766e] transition hover:border-[#0f766e] hover:bg-[#0f766e] hover:text-white"
                    >
                      Quote
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071b32] py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#0f766e]/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5">
          <div className="mb-12 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f97316]">
              Workflow
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              From empty truck to settled POD.
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#14b8a6]" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#09233e]/90 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#14b8a6]/50"
              >
                <span className="font-mono text-3xl font-extrabold text-[#14b8a6]">
                  {item.step}
                </span>

                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUCK GALLERY */}
      <section className="bg-[#f5f8fc] py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f766e]">
                Truck Gallery ({GALLERY.length} Units)
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071b32]">
                Every truck class we dispatch.
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#f97316]" />
            </div>

            <span className="text-xs font-medium text-slate-500">
              Click any truck frame to expand
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {GALLERY.map((photo) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative h-56 overflow-hidden rounded-2xl bg-[#071b32] text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-[#14b8a6]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071b32] via-[#071b32]/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#14b8a6]">
                    {photo.meta}
                  </div>

                  <div className="mt-1 text-sm font-bold leading-snug">{photo.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="border-y border-[#dce7ed] bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f97316]">
                Carrier Feedback
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071b32]">
                Trusted on Google by fleets nationwide.
              </h2>
            </div>

            <GoogleBadge />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((r) => (
              <article
                key={r.author}
                className="flex flex-col justify-between rounded-2xl border border-[#dce7ed] bg-[#f5f8fc] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#14b8a6] hover:shadow-lg"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#f97316]">★★★★★</span>
                    <span className="text-[11px] font-medium text-slate-400">{r.date}</span>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-700">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 border-t border-[#dce7ed] pt-3">
                  <div className="text-sm font-bold text-[#071b32]">{r.author}</div>
                  <div className="text-xs text-slate-500">{r.fleet}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE CALLING DESK */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071b32] py-20 text-white">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#0f766e]/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f97316]">
                Live Calling Desk
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
                Our dispatchers calling, negotiating &amp; handling every load.
              </h2>

              <div className="mt-4 h-1 w-16 rounded-full bg-[#14b8a6]" />

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                Direct broker calls, driver check-calls, detention follow-ups, and rate confirmations
                managed live from pickup to delivery.
              </p>
            </div>

            <span className="rounded-lg border border-[#14b8a6]/30 bg-[#0f766e]/15 px-3 py-2 font-mono text-xs font-semibold text-[#5eead4]">
              6 Live Desk Frames
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DISPATCH_CALL_GALLERY.map((photo) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-[#09233e] text-left shadow-lg focus:outline-none focus:ring-2 focus:ring-[#14b8a6]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071b32]/95 via-[#071b32]/25 to-transparent" />

                <div className="absolute bottom-3.5 left-4 right-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#f97316]">
                    {photo.meta}
                  </div>

                  <div className="mt-1 text-sm font-bold text-white">{photo.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f5f8fc] py-20 text-slate-900">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f766e]">
              FAQ
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-[#071b32]">
              Common carrier &amp; shipper questions.
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#f97316]" />

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear terms on contracts, equipment support, claims, and onboarding.
            </p>
          </div>

          <div className="overflow-hidden divide-y divide-[#e5edf2] rounded-2xl border border-[#dce7ed] bg-white lg:col-span-7">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;

              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-bold text-[#071b32] transition hover:bg-[#f5f8fc]"
                  >
                    <span>{item.q}</span>

                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-base transition ${
                      open
                        ? 'bg-[#0f766e] text-white'
                        : 'bg-[#0f766e]/10 text-[#0f766e]'
                    }`}>
                      {open ? '−' : '+'}
                    </span>
                  </button>

                  {open && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020b16]/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#14b8a6]/30 bg-[#071b32] shadow-2xl"
          >
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[72vh] w-full object-cover"
            />

            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-xs font-semibold uppercase text-[#14b8a6]">
                  {lightbox.meta}
                </div>

                <div className="mt-1 text-base font-bold text-white">
                  {lightbox.title}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-xl bg-[#f97316] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#ea580c]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
