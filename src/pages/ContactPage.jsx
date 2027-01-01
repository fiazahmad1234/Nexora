import React, { useState } from "react";

import SaleBanner from '../components/UsaCoverageMap';

import { saveSubmission } from '../lib/saveSubmission';
const TRUCK_IMAGE =
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85";

const initialForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  equipment: "",
  message: "",
};

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ContactIcon({ type }) {
  const paths = {
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    phone: (
      <path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10 20.5 3.5 14 3 5a2 2 0 0 1 2-2Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      {paths[type]}
    </svg>
  );
}

export default function ContactPage({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitted(false);
    setProgress(15);
    setProgressLabel("Validating inquiry...");

    let stepTimer;
    let midTimer;

    try {
      stepTimer = setTimeout(() => {
        setProgress(45);
        setProgressLabel("Sending to Nexora team...");
      }, 180);

      midTimer = setTimeout(() => {
        setProgress(75);
        setProgressLabel("Saving inquiry...");
      }, 420);

      await saveSubmission({
        type: 'contact',
        data: form,
        status: 'New'
      });

      clearTimeout(stepTimer);
      clearTimeout(midTimer);

      setProgress(100);
      setProgressLabel("Submitted");
      setSubmitted(true);
      setForm(initialForm);

      if (onNotify) {
        onNotify(
          'Your inquiry has been submitted successfully.',
          'success'
        );
      }

      setTimeout(() => {
        setIsSubmitting(false);
        setProgress(0);
        setProgressLabel("");
      }, 1200);
    } catch (error) {
      clearTimeout(stepTimer);
      clearTimeout(midTimer);
      console.error('Contact submission error:', error);
      setProgress(0);
      setProgressLabel("");
      setIsSubmitting(false);
      if (onNotify) {
        onNotify('Unable to submit your inquiry. Please try again.', 'error');
      }
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3.5 text-sm text-[#10243d] outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10";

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
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative z-10 mx-auto grid min-h-[390px] max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-16">

          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-teal-300 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              Contact Nexora Logistics
            </span>

            <h1 className="mt-6 text-4xl font-black leading-[1.12] text-white sm:text-5xl lg:text-6xl">
              Let's Move Your
              <span className="text-teal-400"> Business</span>
              <br />
              Forward Together.
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:text-base lg:mx-0 lg:text-lg">
              Looking for dependable dispatch support? Connect with our team
              and let's find the right freight solutions for your business.
            </p>

            <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-orange-500 lg:mx-0" />

            <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 text-[11px] font-semibold text-white/90 sm:text-xs lg:justify-start">
              <span>✓ No Forced Dispatch</span>
              <span>✓ Carrier Focused</span>
              <span>✓ Dedicated Support</span>
            </div>
          </div>

          {/* HERO CONTACT CARD */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -right-3 -top-3 h-24 w-24 rounded-2xl bg-teal-400/20 blur-sm" />

            <div className="relative rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500 text-white shadow-lg shadow-teal-900/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-7 w-7"
                >
                  <path d="M4 5h16v14H4z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </div>

              <p className="text-xs font-bold uppercase tracking-[2px] text-teal-300">
                We're Here to Help
              </p>

              <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                Let's Start a Conversation
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-200">
                Tell us about your trucking business and what kind of
                dispatch support you need.
              </p>

              <div className="mt-7 border-t border-white/15 pt-5">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
                  <span className="text-sm font-semibold text-white">
                    Your business. Our priority.
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="relative z-20 mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

          {/* LEFT INFORMATION */}
          <div className="flex flex-col">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-100 px-4 py-2 text-xs font-extrabold text-teal-800">
              ◎ Get In Touch
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              We're Ready to
              <br />
              <span className="text-teal-600">Help You Grow.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Whether you're an owner-operator or managing a growing fleet,
              Nexora Logistics is ready to discuss how we can support your
              operations.
            </p>

            <div className="mt-8 space-y-4">

              {/* EMAIL */}
              <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                  <ContactIcon type="email" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">Email Us</h3>
                  <p className="mt-1 break-all text-sm text-slate-500">
                    dispatch@nexoralogistics.com
                  </p>
                  <p className="mt-2 text-xs font-semibold text-teal-700">
                    Send us your inquiry
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                  <ContactIcon type="phone" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">Call Our Team</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    +1 (800) 555-0194
                  </p>
                  <p className="mt-2 text-xs font-semibold text-orange-600">
                    Let's discuss your needs
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  <ContactIcon type="location" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold">Our Service Area</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Supporting trucking businesses across the United States.
                  </p>
                </div>
              </div>

            </div>

            {/* SMALL NOTE */}
            <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-5">
              <p className="text-sm font-extrabold text-teal-900">
                Have a truck ready to dispatch?
              </p>
              <p className="mt-2 text-sm leading-6 text-teal-800/80">
                Share your equipment type and location with us so we can
                better understand your dispatch requirements.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_15px_45px_rgba(15,35,65,0.08)] sm:p-8 lg:p-10">

            <div className="mb-7 border-b border-slate-100 pb-6">
              <span className="text-xs font-extrabold uppercase tracking-[2px] text-teal-600">
                Send an Inquiry
              </span>

              <h2 className="mt-3 text-2xl font-black text-[#10243d] sm:text-3xl">
                Tell Us About Your Business
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill out the form below and share how we can help.
              </p>
            </div>

            <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Full Name *
                  </label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Company Name
                  </label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (000) 000-0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  Equipment Type
                </label>
                <select
                  name="equipment"
                  value={form.equipment}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select equipment type</option>
                  <option value="Dry Van">Dry Van</option>
                  <option value="Reefer">Reefer</option>
                  <option value="Flatbed">Flatbed</option>
                  <option value="Box Truck">Box Truck</option>
                  <option value="Cargo Van">Cargo Van</option>
                  <option value="Power Only">Power Only</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-700">
                  How Can We Help You? *
                </label>
                <textarea
                  required
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your trucking business and dispatch requirements..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {(isSubmitting || progress > 0) && (
                <div aria-live="polite">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-teal-800">
                    <span>{progressLabel || "Submitting..."}</span>
                    <span className="font-mono">{progress}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0f766e] to-[#f97316] transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {submitted && (
                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm font-semibold text-teal-800">
                  Thank you! Your form has been submitted in this demo.
                  Connect an email service or backend to receive inquiries.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#0f766e] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-1 hover:bg-[#0b5f59] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isSubmitting ? `Submitting (${progress}%)...` : "Submit Your Inquiry"}
                <ArrowIcon />
              </button>

              <p className="text-center text-xs text-slate-400">
- Required fields. Your information is used to respond to
                your inquiry.
              </p>
            </form>
          </div>

        </div>
      </section>
       <>
      <SaleBanner />
      {/* Your website content */}
    </> 

      {/* WHY CONTACT US */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-teal-100 px-4 py-2 text-xs font-bold text-teal-800">
              ★ Why Nexora Logistics
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              More Than Just Dispatch
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              We focus on building dependable partnerships that help
              carriers operate with confidence.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Carrier First",
                description:
                  "We put carrier priorities first and work to find freight opportunities that fit your operation.",
              },
              {
                number: "02",
                title: "Clear Communication",
                description:
                  "Stay informed with dependable communication and support throughout the dispatch process.",
              },
              {
                number: "03",
                title: "No Forced Dispatch",
                description:
                  "Keep control of your business and make the decisions that work best for your operation.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:bg-white hover:shadow-xl sm:p-7"
              >
                <span className="text-3xl font-black text-teal-600/30 transition group-hover:text-teal-600">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-orange-500 transition-all group-hover:w-16" />
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 py-12 sm:px-8 sm:py-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b2541] to-[#0f766e] px-5 py-12 text-center shadow-xl sm:px-8 sm:py-16">

          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-12 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[3px] text-teal-200">
              Your Next Move Starts Here
            </span>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Grow Your Trucking Business?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-teal-50 sm:text-base">
              Connect with Nexora Logistics and take the next step
              toward dependable dispatch support.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("contact-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-orange-500 px-8 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Get Started Today
              <ArrowIcon />
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}