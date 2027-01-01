import React, { useState, useMemo } from 'react';
import { saveSubmission } from '../lib/saveSubmission';

const RATES_PER_MILE = {
  'Dry Van': 2.15,
  Reefer: 2.65,
  Flatbed: 2.85,
  'Box Truck': 1.85,
  Hotshot: 2.3,
};

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-teal-600/15';

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const initialForm = {
  name: '',
  phone: '',
  pickup: '',
  drop: '',
  equip: 'Dry Van',
  miles: 780,
  weight: 38000,
  date: getToday(),
  notes: '',
};

export default function BookLoadPage({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [bookings, setBookings] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const rpm = RATES_PER_MILE[form.equip] || 2.15;

  const estimatedTotal = useMemo(() => {
    const miles = Math.max(0, Number(form.miles) || 0);

    return (miles * rpm).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [form.miles, rpm]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const notify = (message, type = 'success') => {
    if (onNotify) {
      onNotify(message, type);
    } else if (type === 'error') {
      alert(message);
    } else {
      alert(message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (Number(form.miles) < 10) {
      notify('Please enter at least 10 miles.', 'error');
      return;
    }

    setSubmitting(true);
    setSubmittedRef('');
    setProgress(15);
    setProgressLabel('Validating booking details...');

    let stepTimer;
    let midTimer;

    try {
      stepTimer = setTimeout(() => {
        setProgress(45);
        setProgressLabel('Calculating lane rate...');
      }, 180);

      midTimer = setTimeout(() => {
        setProgress(75);
        setProgressLabel('Saving load booking...');
      }, 420);

      const referenceId = await saveSubmission({
        type: 'booking',
        data: {
          ...form,
          miles: Number(form.miles),
          weight: Number(form.weight),
          estimatedRate: Number(
            (Number(form.miles) * rpm).toFixed(2)
          ),
          ratePerMile: rpm,
        },
        status: 'Pending Dispatch',
      });

      clearTimeout(stepTimer);
      clearTimeout(midTimer);

      setProgress(100);
      setProgressLabel('Submitted');
      setSubmittedRef(referenceId);

      const newBooking = {
        id: referenceId,
        ...form,
        status: 'Pending Dispatch',
      };

      setBookings((prev) => [newBooking, ...prev].slice(0, 10));

      setForm({
        ...initialForm,
        date: getToday(),
      });

      notify(`Load ${referenceId} submitted successfully!`, 'success');

      setTimeout(() => {
        setSubmitting(false);
        setProgress(0);
        setProgressLabel('');
      }, 1200);
    } catch (error) {
      clearTimeout(stepTimer);
      clearTimeout(midTimer);
      console.error('Booking submission error:', error);

      setProgress(0);
      setProgressLabel('');
      setSubmitting(false);

      notify(
        error?.message || 'Booking failed. Please check your Supabase connection and try again.',
        'error'
      );
    }
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-[#0b1f33] to-[#132f4a] py-14 text-center text-white">
        <div className="mx-auto max-w-4xl px-5">
          <h1 className="mb-2 text-3xl font-extrabold sm:text-4xl">
            Book a Load
          </h1>

          <p className="text-sm text-slate-300 sm:text-base">
            Enter your shipment or lane details below for an estimated
            rate and dispatch review.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-5 lg:grid-cols-12">

          {/* Booking Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <h2 className="mb-5 text-xl font-bold text-[#0b1f33]">
              Booking Your Load
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Company / Full Name *
                </label>

                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Carriers LLC"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 234-5678"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Pickup City / State *
                </label>

                <input
                  type="text"
                  required
                  placeholder="e.g. Dallas, TX"
                  value={form.pickup}
                  onChange={(e) => updateField('pickup', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Delivery City / State *
                </label>

                <input
                  type="text"
                  required
                  placeholder="e.g. Atlanta, GA"
                  value={form.drop}
                  onChange={(e) => updateField('drop', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Equipment Type
                </label>

                <select
                  value={form.equip}
                  onChange={(e) => updateField('equip', e.target.value)}
                  className={inputCls}
                >
                  {Object.keys(RATES_PER_MILE).map((eq) => (
                    <option key={eq} value={eq}>
                      {eq}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Estimated Miles *
                </label>

                <input
                  type="number"
                  min="10"
                  required
                  value={form.miles}
                  onChange={(e) => updateField('miles', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Weight (lbs)
                </label>

                <input
                  type="number"
                  min="100"
                  value={form.weight}
                  onChange={(e) => updateField('weight', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Pickup Date *
                </label>

                <input
                  type="date"
                  required
                  min={getToday()}
                  value={form.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Special Instructions (Optional)
                </label>

                <textarea
                  rows="3"
                  placeholder="Appointment time, liftgate, tarp, or temperature notes..."
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  className={inputCls}
                />
              </div>

              {(submitting || progress > 0) && (
                <div className="sm:col-span-2" aria-live="polite">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#0f766e]">
                    <span>{progressLabel || 'Submitting...'}</span>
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

              {submittedRef && (
                <div className="sm:col-span-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                  Load{' '}
                  <span className="font-mono font-bold text-[#0b1f33]">
                    {submittedRef}
                  </span>{' '}
                  submitted successfully! Pending dispatch review.
                </div>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#0f766e] py-3 text-sm font-semibold text-white transition hover:bg-[#0d9488] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? `Submitting (${progress}%)...` : 'Submit Load Booking'}
                </button>
              </div>
            </form>
          </div>

          {/* Right Side */}
          <div className="space-y-6 lg:col-span-5">

            {/* Rate Estimate */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-1 text-lg font-bold text-[#0b1f33]">
                Instant Rate Estimate
              </h3>

              <p className="mb-4 text-sm text-slate-600">
                Based on equipment averages and estimated mileage.
              </p>

              <div className="rounded-lg border border-teal-200 bg-teal-50 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                  Estimated Linehaul Rate
                </div>

                <div className="mt-1 text-3xl font-extrabold text-[#0b1f33]">
                  ${estimatedTotal}
                </div>

                <div className="mt-1 text-xs text-slate-600">
                  Rate per mile: ${rpm.toFixed(2)}/mi ({form.equip})
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Estimate only. Final pricing is subject to dispatch confirmation.
              </p>
            </div>

            {/* Recent Bookings */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0b1f33]">
                  Recent Bookings
                </h3>

                <span className="text-xs text-slate-500">
                  {bookings.length} submitted
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 uppercase text-[#0b1f33]">
                      <th className="px-3 py-2">ID</th>
                      <th className="px-3 py-2">Route</th>
                      <th className="px-3 py-2">Equip</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.length === 0 ? (
                      <tr>
                        <td
                          colSpan="4"
                          className="px-3 py-5 text-center text-slate-500"
                        >
                          No bookings submitted in this session.
                        </td>
                      </tr>
                    ) : (
                      bookings.map((booking) => (
                        <tr
                          key={booking.id}
                          className="border-b border-slate-100"
                        >
                          <td className="px-3 py-2.5 font-bold text-[#0b1f33]">
                            {booking.id}
                          </td>

                          <td className="px-3 py-2.5">
                            {booking.pickup} → {booking.drop}
                          </td>

                          <td className="px-3 py-2.5">
                            {booking.equip}
                          </td>

                          <td className="px-3 py-2.5">
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Your message has been submitted to admin. we will contact with you within 20 minute.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}