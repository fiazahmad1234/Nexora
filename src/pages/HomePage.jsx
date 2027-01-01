import React, { useEffect, useState } from 'react';
import SaleBanner from '../components/UsaCoverageMap';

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
    src: 'https://d2uhsaoc6ysewq.cloudfront.net/50300/Dry-Van-Trailers-Vanguard-VXP-58273318.jpg',
    title: '53ft Dry Van Semi',
    meta: 'Dry Van OTR',
    payload: 'Up to 45,000 lbs',
    rate: '$2.15–$2.90/mi',
    summary: 'Palletized retail, CPG, and general dry freight with sealed dock-to-dock tracking.',
  },
  {
    src: 'https://miletruck.com/Heros/solutions/reefer.webp',
    title: 'Interstate Reefer Rig',
    meta: 'Cold Chain',
    payload: '-20°F to +70°F',
    rate: '$2.65–$3.50/mi',
    summary: 'Temperature-controlled produce, dairy, and pharma loads with continuous reefer logs.',
  },
  {
    src: 'https://cdn.ebizautos.media/used-2024-hino-l6-26ftboxwliftgate-8869-22922806-9-640.jpg',
    title: '26ft Box Truck Unit',
    meta: 'Box Truck',
    payload: 'Liftgate • 10k–14k lbs',
    rate: '$1.85–$2.60/mi',
    summary: 'Final-mile deliveries, store replenishments, and tight-dock regional lanes.',
  },
  {
    src: 'https://avcargoteam.com/uploads/posts/2023-04/12-1.jpg',
    title: 'Flatbed Cargo Hauler',
    meta: 'Flatbed',
    payload: 'Up to 48,000 lbs',
    rate: '$2.85–$3.95/mi',
    summary: 'Open-deck steel coils, lumber bundles, crated machinery, and strap/chain freight.',
  },
  {
    src: 'https://lirp.cdn-website.com/304d44d5/dms3rep/multi/opt/shutterstock_2389316797-640w.jpg',
    title: 'Step Deck & Drop Deck',
    meta: 'Step Deck',
    payload: 'Up to 48,000 lbs • Ramps',
    rate: '$3.10–$4.15/mi',
    summary: 'Lower deck height for tall equipment, trusses, and roll-on industrial units.',
  },
  {
    src: 'https://images.squarespace-cdn.com/content/v1/68de72498900d31e4b68ee41/7f1d269b-db6d-4233-9c07-9151e9b5c9e8/ChatGPT%2BImage%2BOct%2B3%2C%2B2025%2C%2B11_27_12%2BPM.png',
    title: 'Cargo Van Express',
    meta: 'Cargo Van',
    payload: 'Up to 3,500 lbs',
    rate: '$1.45–$2.10/mi',
    summary: 'Hot-shot expedited parcels, AOG aviation parts, and same-day regional runs.',
  },
  {
    src: 'https://www.bigteximages.com/base-models/36/302225/conversions/optimized.jpg',
    title: '40ft Hotshot Gooseneck',
    meta: 'Hotshot',
    payload: '14k–18k lbs • Oilfield',
    rate: '$2.30–$3.20/mi',
    summary: 'Fast-turn pipe, rig components, and direct-to-site flatbed/hotshot loads.',
  },
  {
    src: 'https://images.contentstack.io/v3/assets/bltd6fbf0727eef6ef7/blt147812c13aeabcc8/increase_capacity_with_third-party_carriers.jpg',
    title: 'Power Only Tractor',
    meta: 'Power Only',
    payload: 'Drop & Hook • Chassis',
    rate: '$1.95–$2.75/mi',
    summary: 'Pre-loaded trailers, port/rail container repositioning, and dedicated yard swaps.',
  },
  {
    src: 'https://www.taxairnationwide.com/Content/files/content-images/Conestoga-Bottom.jpg',
    title: 'Conestoga Rolling Tarp',
    meta: 'Conestoga',
    payload: 'Weather-Sealed Deck',
    rate: '$3.00–$3.90/mi',
    summary: 'Crane-side loading with full retractable tarp protection for sensitive cargo.',
  },
  {
    src: 'https://buckinghamtransport.com/wp-content/uploads/2025/08/Fontaine-Renegade-Non-Stretch-Trailer-Photo-1.jpg',
    title: 'Lowboy / RGN Heavy Haul',
    meta: 'Lowboy / RGN',
    payload: '80k+ lbs • Escort Ready',
    rate: '$4.20–$6.50/mi',
    summary: 'Detachable gooseneck transport for excavators, dozers, and oversized builds.',
  },
  {
    src: 'https://www.trucks.nl/pictures/ad-7347872-e6f63f39bc9c0bc4/schuifzeil_oplegger_pacton_kooi_aap_stabler_steer_axle_2001_7347872-4.jpg?format=jpg&h=832&quality=70&w=1110',
    title: 'Curtain Side / Tautliner',
    meta: 'Curtain Side',
    payload: 'Side-Load • Up to 45k lbs',
    rate: '$2.70–$3.60/mi',
    summary: 'Rapid forklift access from either side with enclosed weather protection.',
  },
  {
    src: 'https://northtexasprime.com/grava.jpeg',
    title: 'Dump Truck & Bulk',
    meta: 'Dump / Hopper',
    payload: 'Aggregate & Grain',
    rate: '$2.60–$3.80/mi',
    summary: 'End-dump and belly-dump hauls for gravel, asphalt, demolition, and ag bulk.',
  },
  {
    src: 'https://www.trucknews.com/wp-content/uploads/2021/11/TN-Liquid-Tanks-1-credit-Park-1024x683.jpg',
    title: 'Tanker & Liquid Bulk',
    meta: 'Tanker',
    payload: 'Food-Grade & Industrial',
    rate: '$3.10–$4.40/mi',
    summary: 'Baffled and smooth-bore tank moves with washout and seal verification.',
  },
  {
    src: 'https://www.allstatetostateautotransport.com/public/icons/The-Best-Way-to-Transport-a-Car.png',
    title: 'Auto Carrier / Car Hauler',
    meta: 'Auto Hauler',
    payload: '7–9 Vehicles • Enclosed/Open',
    rate: '$2.40–$3.60/mi',
    summary: 'Dealership transfers, auction runs, and high-value enclosed vehicle lanes.',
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

const FLEET_UNITS = [
  {
    id: 'dry-van',
    name: '53ft Dry Van',
    plate: 'NX-5300-DV',
    lane: 'DAL → ATL',
    distance: '781 mi',
    rpm: '$2.78/mi',
    gross: '$2,171',
    payload: '45,000 lbs',
    tag: 'High Demand',
    bodyStyle: 'van',
  },
  {
    id: 'reefer',
    name: 'Reefer Cold Chain',
    plate: 'NX-5310-RF',
    lane: 'CHI → LAX',
    distance: '2,015 mi',
    rpm: '$3.35/mi',
    gross: '$6,750',
    payload: '-10°F • 42k lbs',
    tag: 'Priority',
    bodyStyle: 'reefer',
  },
  {
    id: 'flatbed',
    name: '48ft Flatbed',
    plate: 'NX-4800-FB',
    lane: 'HOU → PHX',
    distance: '1,175 mi',
    rpm: '$3.45/mi',
    gross: '$4,054',
    payload: '48,000 lbs',
    tag: 'Open',
    bodyStyle: 'flatbed',
  },
  {
    id: 'box-truck',
    name: '26ft Box Truck',
    plate: 'NX-2600-BX',
    lane: 'ORD → DTW',
    distance: '283 mi',
    rpm: '$2.35/mi',
    gross: '$665',
    payload: 'Liftgate • 10k lbs',
    tag: 'Dedicated',
    bodyStyle: 'box',
  },
  {
    id: 'power-only',
    name: 'Power Only',
    plate: 'NX-0091-PO',
    lane: 'SAV → MEM',
    distance: '528 mi',
    rpm: '$2.42/mi',
    gross: '$1,278',
    payload: 'Drop & Hook',
    tag: 'Fast Turn',
    bodyStyle: 'tractor',
  },
];

const CYCLE_MS = 3800;

const fieldCls =
  'w-full rounded-xl border border-white/10 bg-[#071b32] px-3.5 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-[#14b8a6] focus:ring-2 focus:ring-[#14b8a6]/15';

function TruckSilhouette({ kind, className = '' }) {
  return (
    <svg
      viewBox="0 0 220 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M211 49L220 44V58L211 54V49Z" fill="#fdba74" fillOpacity="0.55" />
      <path
        d="M154 24H184C191 24 196 28 200 35L211 49C213 52 213 56 211 58H154V24Z"
        fill="currentColor"
        fillOpacity="0.95"
      />
      <path d="M174 30H188L196 42H174V30Z" fill="#071b32" fillOpacity="0.65" />

      {kind === 'flatbed' ? (
        <>
          <rect x="10" y="48" width="140" height="8" rx="2" fill="currentColor" />
          <rect x="24" y="34" width="46" height="14" rx="2" fill="currentColor" fillOpacity="0.55" />
          <rect x="78" y="28" width="58" height="20" rx="2" fill="currentColor" fillOpacity="0.72" />
        </>
      ) : kind === 'box' ? (
        <rect x="52" y="20" width="98" height="38" rx="5" fill="currentColor" fillOpacity="0.86" />
      ) : kind === 'tractor' ? (
        <rect x="126" y="46" width="28" height="10" rx="2" fill="currentColor" fillOpacity="0.55" />
      ) : (
        <rect x="10" y="14" width="140" height="44" rx="6" fill="currentColor" fillOpacity="0.88" />
      )}

      {kind === 'reefer' && (
        <g stroke="#071b32" strokeOpacity="0.35" strokeWidth="2">
          <line x1="34" y1="18" x2="34" y2="54" />
          <line x1="58" y1="18" x2="58" y2="54" />
          <line x1="82" y1="18" x2="82" y2="54" />
          <line x1="106" y1="18" x2="106" y2="54" />
          <line x1="130" y1="18" x2="130" y2="54" />
        </g>
      )}
      {kind === 'van' && (
        <g stroke="#071b32" strokeOpacity="0.25" strokeWidth="1.5">
          <line x1="14" y1="26" x2="146" y2="26" />
          <line x1="14" y1="38" x2="146" y2="38" />
        </g>
      )}

      {[38, 66, 126, 174, 198].map((cx) =>
        (kind === 'box' && cx < 60) || (kind === 'tractor' && cx < 130) ? null : (
          <g key={cx}>
            <circle cx={cx} cy="58" r="10" fill="#071b32" stroke="currentColor" strokeWidth="2.5" />
            <circle cx={cx} cy="58" r="3.8" fill="currentColor" fillOpacity="0.85" />
          </g>
        )
      )}
    </svg>
  );
}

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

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

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FLEET_UNITS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const unit = FLEET_UNITS[activeIdx];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmittedRef('');
    setProgress(15);
    setProgressLabel('Validating load details...');

    let stepTimer;
    let midTimer;

    try {
      stepTimer = setTimeout(() => {
        setProgress(45);
        setProgressLabel('Routing to dispatch desk...');
      }, 180);

      midTimer = setTimeout(() => {
        setProgress(75);
        setProgressLabel('Saving submission...');
      }, 420);

      const ref = await saveSubmission({
        type: 'dispatch',
        data: submission,
        status: 'New',
      });

      clearTimeout(stepTimer);
      clearTimeout(midTimer);

      setProgress(100);
      setProgressLabel('Submitted');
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

      setTimeout(() => {
        setIsSubmitting(false);
        setProgress(0);
        setProgressLabel('');
      }, 1200);
    } catch (error) {
      clearTimeout(stepTimer);
      clearTimeout(midTimer);
      console.error('Dispatch submission error:', error);
      setProgress(0);
      setProgressLabel('');
      setIsSubmitting(false);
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

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 md:px-0 lg:grid-cols-12 lg:py-24">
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

              {(isSubmitting || progress > 0) && (
                <div className="mt-4" aria-live="polite">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#99f6e4]">
                    <span>{progressLabel || 'Submitting...'}</span>
                    <span className="font-mono">{progress}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className="h-2 w-full overflow-hidden rounded-full bg-white/10"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#f97316] transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {submittedRef && (
                <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  Logged under{' '}
                  <span className="font-mono font-bold text-white">{submittedRef}</span>.
                  Dispatcher notified.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full rounded-xl bg-[#f97316] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? `Submitting (${progress}%)...` : 'Submit to Dispatch Desk'}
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

        <>
      <SaleBanner />
      {/* Your website content */}
    </> 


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
   {/* TRUCK GALLERY — 3-COLUMN PORTFOLIO WITH LOAD SPECS */}
     <section className="border-y border-[#dce7ed] bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#e5edf2] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0f766e]">
                Equipment &amp; Load Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071b32] sm:text-4xl">
                Every truck &amp; load class we dispatch.
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-[#f97316]" />
            </div>

            <span className="text-xs font-semibold text-slate-500">
              {GALLERY.length} units • Click any card to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((photo) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => setLightbox(photo)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce7ed] bg-[#071b32] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0f766e] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#051324]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85';
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-md bg-[#071b32]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#5eead4] backdrop-blur-sm">
                    {photo.meta}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-extrabold leading-snug text-white transition-colors group-hover:text-[#99f6e4]">
                        {photo.title}
                      </h3>
                      <span className="shrink-0 rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#f97316]">
                        {photo.rate}
                      </span>
                    </div>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
                      {photo.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px]">
                    <span className="font-medium text-slate-400">
                      {photo.payload}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#5eead4] transition-colors group-hover:text-[#f97316]">
                      Quote Load
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      


<section className="relative overflow-hidden border-t border-white/10 bg-[#06182c] py-20 text-white">
<style>{`
  @keyframes nxTruckMove {
    0% { transform: translateX(-115%); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateX(115%); opacity: 0; }
  }
  @keyframes nxRoad {
    from { background-position: 0 0; }
    to { background-position: -160px 0; }
  }
  @keyframes nxBar {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  .nx-truck-move {
    will-change: transform, opacity;
    animation: nxTruckMove 5.8s linear infinite;
  }
  .nx-road {
    will-change: background-position;
    background-image: repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.28) 0 24px,
      transparent 24px 48px
    );
    animation: nxRoad 1.8s linear infinite;
  }
  .nx-bar {
    transform-origin: left center;
    animation: nxBar ${CYCLE_MS}ms linear forwards;
  }
  @media (prefers-reduced-motion: reduce) {
    .nx-truck-move, .nx-road, .nx-bar { animation: none !important; }
  }
`}</style>

      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-teal-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
              Live Fleet Command
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Equipment rotating on <span className="text-teal-300">active lanes.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('book')}
            className="inline-flex items-center gap-2 self-start rounded-lg bg-[#f97316] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-orange-950/30 transition hover:-translate-y-0.5 hover:bg-[#ea580c] sm:self-auto"
          >
            Book {unit.name} <span>→</span>
          </button>
        </div>

        {/* Balanced 2-Column Glass Grid */}
        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: Clean Equipment Selector List */}
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {FLEET_UNITS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                    isActive
                      ? 'border-teal-400/50 bg-[#0b2a43]/90 shadow-lg shadow-black/25'
                      : 'border-white/10 bg-[#092036]/60 hover:border-white/25 hover:bg-[#0b263d]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isActive ? 'bg-[#f97316]' : 'bg-white/20 group-hover:bg-teal-400/60'
                        }`}
                      />
                      <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {item.name}
                      </span>
                    </div>
                    <span className="mt-0.5 block pl-4 font-mono text-[11px] text-slate-400">
                      {item.lane} • {item.payload}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className={`block font-mono text-sm font-extrabold ${isActive ? 'text-teal-300' : 'text-slate-300'}`}>
                      {item.rpm}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#fdba74]">
                      {item.tag}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sleek Moving Truck Glass Display */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-400/20 bg-gradient-to-br from-[#0b2a43]/85 via-[#092238]/85 to-[#071b32]/95 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/60 to-transparent" />

              {/* Top Row */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal-300">
                    {unit.plate} • {unit.tag}
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold text-white">
                    {unit.name}
                  </h3>
                </div>

                <div className="rounded-lg border border-white/15 bg-[#06182c]/70 px-3 py-1.5 text-right font-mono">
                  <div className="text-xs font-bold text-[#fdba74]">{unit.lane}</div>
                  <div className="text-[10px] text-slate-400">{unit.distance}</div>
                </div>
              </div>

              {/* Moving Truck Stage */}
              <div className="relative my-7 h-28 overflow-hidden rounded-xl border border-white/10 bg-[#051424]/80">
                <div className="pointer-events-none absolute inset-x-0 top-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div
                  key={unit.id}
                  className="nx-truck-move absolute inset-x-0 bottom-3.5 flex justify-center"
                >
                  <TruckSilhouette
                    kind={unit.bodyStyle}
                    className="h-16 w-60 text-teal-300 drop-shadow-[0_8px_16px_rgba(45,212,191,0.35)]"
                  />
                </div>

                <div className="nx-road absolute inset-x-0 bottom-2 h-[2px] opacity-65" />
              </div>

              {/* Bottom Telemetry Row */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Payload
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold text-white">
                    {unit.payload}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Est. Gross
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-bold tabular-nums text-white">
                    {unit.gross}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Target Rate
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-extrabold tabular-nums text-[#f97316]">
                    {unit.rpm}
                  </span>
                </div>
              </div>

              {/* Auto-cycle Progress Bar */}
              {!paused && (
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                  <div
                    key={unit.id}
                    className="nx-bar h-full bg-gradient-to-r from-teal-400 to-[#f97316]"
                  />
                </div>
              )}
            </div>
          </div>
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
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#dce7ed] bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left font-bold text-[#071b32]"
                  >
                    <span>{item.q}</span>
                    <span className="ml-4 font-mono text-lg text-[#0f766e]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e5edf2] px-6 py-4 text-sm leading-relaxed text-slate-600">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020b16]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#071b32] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#14b8a6]">
                  {lightbox.meta}
                </div>
                <div className="text-base font-bold text-white">{lightbox.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-lg bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20"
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