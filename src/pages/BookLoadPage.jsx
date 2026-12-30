import React, { useState, useMemo, useEffect } from 'react';

const RATES_PER_MILE = {
  'Dry Van': 2.15,
  Reefer: 2.65,
  Flatbed: 2.85,
  'Box Truck': 1.85,
  Hotshot: 2.3,
};

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-teal-600/15';

export default function BookLoadPage({ onNotify }) {
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    equip: 'Dry Van',
    miles: 780,
    weight: 38000,
    date: today,
    notes: '',
  });

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('nexora_bookings') || '[]');
      setBookings(saved);
    } catch {
      setBookings([]);
    }
  }, []);

  const rpm = RATES_PER_MILE[form.equip] || 2.15;
  const estimatedTotal = useMemo(() => {
    const m = Math.max(0, parseFloat(form.miles) || 0);
    return (m * rpm).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [form.miles, rpm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      id: 'NX-' + Math.floor(1000 + Math.random() * 9000),
      ...form,
      status: 'Pending Dispatch',
    };
    const updated = [newBooking, ...bookings].slice(0, 10);
    setBookings(updated);
    localStorage.setItem('nexora_bookings', JSON.stringify(updated));
    onNotify(`Load ${newBooking.id} submitted! Our dispatcher will call shortly.`);
    setForm((prev) => ({ ...prev, name: '', phone: '', pickup: '', drop: '', notes: '' }));
  };

  const clearHistory = () => {
    setBookings([]);
    localStorage.removeItem('nexora_bookings');
    onNotify('Booking history cleared.');
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-[#0b1f33] to-[#132f4a] py-14 text-center text-white">
        <div className="mx-auto max-w-4xl px-5">
          <h1 className="mb-2 text-3xl font-extrabold sm:text-4xl">Book a Load</h1>
          <p className="text-sm text-slate-300 sm:text-base">
            Enter your shipment or lane details below for an instant estimated rate and immediate
            dispatch confirmation.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-5 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <h2 className="mb-5 text-xl font-bold text-[#0b1f33]">Load Booking Form</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Company / Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Carriers LLC"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, pickup: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, drop: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0b1f33]">
                  Equipment Type
                </label>
                <select
                  value={form.equip}
                  onChange={(e) => setForm({ ...form, equip: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, miles: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, weight: e.target.value })}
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
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className={inputCls}
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0f766e] py-3 text-sm font-semibold text-white transition hover:bg-[#0d9488]"
                >
                  Submit Load Booking
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-1 text-lg font-bold text-[#0b1f33]">Instant Rate Estimate</h3>
              <p className="mb-4 text-sm text-slate-600">
                Based on current equipment averages and estimated mileage.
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
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#0b1f33]">Recent Bookings</h3>
                {bookings.length > 0 && (
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Clear
                  </button>
                )}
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
                        <td colSpan="4" className="px-3 py-5 text-center text-slate-500">
                          No bookings submitted yet.
                        </td>
                      </tr>
                    ) : (
                      bookings.map((b) => (
                        <tr key={b.id} className="border-b border-slate-100">
                          <td className="px-3 py-2.5 font-bold text-[#0b1f33]">{b.id}</td>
                          <td className="px-3 py-2.5">
                            {b.pickup} → {b.drop}
                          </td>
                          <td className="px-3 py-2.5">{b.equip}</td>
                          <td className="px-3 py-2.5">
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
