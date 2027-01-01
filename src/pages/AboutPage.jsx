
import React from "react";

const OWNER_IMAGE = "/images/fiaz.png";

const TRUCK_IMAGE =
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85";

const reviews = [
  {
    quote:
      "My weekly gross jumped by over $1,400 after switching to Nexora Logistics. They actually fight for detention pay.",
    name: "Marcus Hill",
    role: "Owner-Operator",
    initials: "MH",
  },
  {
    quote:
      "No forced dispatch and super fast communication. Every broker packet and rate con is handled cleanly.",
    name: "Elena Gomez",
    role: "Fleet Manager",
    initials: "EG",
  },
  {
    quote:
      "Reliable 24/7 dispatchers who understand Reefer lanes and keep deadhead miles under 50 miles.",
    name: "David Brooks",
    role: "ColdLine Express",
    initials: "DB",
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <main className="w-full overflow-hidden bg-[#f5f8fc] text-[#10243d]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#071b32]">

        <img
          src={TRUCK_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#061a32] via-[#092b48]/95 to-[#006d75]/80" />

        <div className="absolute -right-20 -top-20 h-[550px] w-48 rotate-[25deg] bg-teal-400/20" />

        <div className="relative z-10 mx-auto grid min-h-[420px] max-w-7xl grid-cols-1 items-center gap-4 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:py-8">

          {/* HERO TEXT */}
          <div className="relative z-20 mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-teal-300 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              About Nexora Logistics
            </span>

            <h1 className="mt-5 text-4xl font-black leading-[1.12] text-white sm:text-5xl lg:text-6xl">
              About
              <span className="text-teal-400"> Nexora</span>
              <br />
              Logistics
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-200 sm:text-base lg:mx-0 lg:text-lg">
              Built by logistics specialists committed to transparency,               strong rates, and dependable freight movement.

            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500 lg:mx-0" />

            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 text-[11px] font-semibold text-white/90 sm:text-xs lg:justify-start">
              <span>✓ Carrier Focused</span>
              <span>✓ No Forced Dispatch</span>
              <span>✓ Reliable Support</span>
            </div>

          </div>

          {/* OWNER PORTRAIT */}
          <div className="relative mx-auto flex h-[350px] w-full max-w-[460px] items-center justify-center sm:h-[420px] lg:h-[480px]">

            {/* Background Glow */}
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/20 blur-[80px] sm:h-72 sm:w-72" />

            {/* Decorative Circle */}
            <div className="absolute bottom-0 left-1/2 h-[280px] w-[250px] -translate-x-1/2 rounded-t-full border border-teal-300/20 bg-gradient-to-b from-teal-400/20 to-blue-500/10 sm:h-[330px] sm:w-[300px]" />

            {/* Decorative Teal Shape */}
            <div className="absolute right-5 top-8 h-24 w-12 rotate-12 rounded-xl bg-teal-400/20 blur-sm sm:h-32 sm:w-16" />

            {/* Owner Image */}
            <img
              src={OWNER_IMAGE}
              alt="Fiaz - Nexora Logistics"
              className="relative z-10 mx-auto h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.30)]"
            />

            {/* Owner Label */}
            <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-xl border border-teal-300/20 bg-[#09233e]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:bottom-5 sm:px-5">

              <p className="text-center text-[9px] font-bold uppercase tracking-[2px] text-teal-300 sm:text-[10px]">
                NEXORA LOGISTICS
              </p>

              <p className="mt-1 text-center text-xs font-bold text-white sm:text-sm">
                Founder & Leadership
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="relative z-20 mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12">

        <div className="grid gap-8 rounded-3xl bg-white p-5 shadow-[0_15px_45px_rgba(15,35,65,0.07)] sm:p-8 md:p-10 lg:grid-cols-2 lg:items-center lg:gap-10">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-xs font-extrabold text-teal-800">
              ◎ Our Mission
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              Keeping Your Wheels
              <br className="hidden sm:block" />
              Turning &amp;{" "}
              <span className="text-teal-600">
                Profits Growing
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Nexora Logistics was founded to remove the stress of load
              hunting, low-ball broker rates, and endless paperwork.
              We act as your dedicated back-office partner, matching
              your trucks with verified brokers and high-yield freight lanes.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Whether you run a single truck or manage a growing fleet,
              our dispatchers track every load from pickup to POD submission.
            </p>

            <button
              onClick={() => onNavigate("contact")}
              className="mt-6 w-full rounded-xl bg-[#0f766e] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-teal-800 sm:w-auto"
            >
              Partner With Us →
            </button>

          </div>

          {/* TRUCK IMAGE */}
          <div className="relative mt-2 w-full">

            <div className="absolute -left-2 -top-3 h-16 w-10 -skew-x-[30deg] rounded-lg bg-teal-500 sm:h-20 sm:w-12" />

            <img
              src={TRUCK_IMAGE}
              alt="Freight truck transportation"
              className="relative z-10 h-[220px] w-full rounded-2xl object-cover shadow-xl sm:h-[300px] lg:h-[330px]"
            />

            <div className="absolute bottom-0 right-0 z-20 rounded-tl-xl rounded-br-2xl bg-teal-600 px-3 py-3 text-[10px] font-bold text-white sm:px-5 sm:text-xs">
              Moving Your Business Forward
            </div>

          </div>

        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        className="bg-[#f5f8fc] px-4 py-12 sm:px-8 sm:py-16"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-9 text-center sm:mb-10">

            <span className="inline-flex rounded-full bg-teal-100 px-4 py-2 text-xs font-bold text-teal-800">
              ★ Client Reviews
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              What Our Carriers Say
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Building relationships through dependable dispatch support.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
              >

                <div className="mb-3 text-4xl font-black leading-none text-teal-500">
                  “
                </div>

                <p className="min-h-[90px] text-sm italic leading-6 text-slate-600">
                  "{review.quote}"
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b2947] text-sm font-bold text-white">
                    {review.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#10243d]">
                      {review.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {review.role}
                    </p>
                  </div>

                  <div className="ml-auto whitespace-nowrap text-sm tracking-wider text-orange-400">
                    ★★★★★
                  </div>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 pb-12 sm:px-8 sm:pb-16">

        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-[#0b2541] to-[#0f766e] px-5 py-10 text-center shadow-xl sm:px-8 sm:py-12">

          <h2 className="text-2xl font-black text-white sm:text-3xl lg:text-4xl">
            Ready to Move Your Business Forward?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-teal-50">
            Let Nexora Logistics handle the dispatch details
            while you focus on growing your trucking business.
          </p>

          <button
            onClick={() => onNavigate("contact")}
            className="mt-7 w-full rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-600 sm:w-auto"
          >
            Become a Partner →
          </button>

        </div>
      </section>

    </main>
  );
}
