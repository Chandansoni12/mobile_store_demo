import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FAQ_ITEMS, IMAGES, STORE_ADDRESS } from '../data/storeData';
import { SafeImage } from './SafeImage';

interface TrustVisitViewProps {
  onBookVisit: (payload: {
    customerName: string;
    phone: string;
    date: string;
    timeSlot: string;
    modelInterest: string;
  }) => void;
}

export const TrustVisitView: React.FC<TrustVisitViewProps> = ({
  onBookVisit,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('4:00 PM – 6:00 PM');
  const [modelInterest, setModelInterest] = useState('iPhone 14 Pro');
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) return;
    onBookVisit({
      customerName: name.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      modelInterest,
    });
    setBooked(true);
  };

  return (
    <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-28 flex flex-col gap-10 lg:gap-12">
      {/* Hero Trust Banner */}
      <section className="bg-light-primary text-light-on-primary rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2.5">
          <span className="self-start px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
            4.9★ Google Rating • 1000+ Happy Buyers
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-balance">
            Why Jagdalpur Trusts Amacho
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-light-surface-dim max-w-prose">
            Every phone is 32-point checked, IMEI verified, and backed by a 6-month store warranty at Gol Bazar.
          </p>
        </div>
        <SafeImage
          src={IMAGES.storeJagdalpur}
          alt="Amacho Mobiles Store Jagdalpur"
          fallbackLabel="Amacho Mobiles — Gol Bazar"
          className="w-full lg:w-80 h-48 object-cover rounded-xl shrink-0"
        />
      </section>

      {/* How It Works 4-Step Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-light-surface-container rounded-2xl p-6 border border-light-outline-variant">
          <span className="font-label text-label-md text-light-on-surface-variant">
            01 • Choose
          </span>
          <h2 className="font-title text-title-lg text-light-on-surface pt-1">
            Pick Your Model
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant pt-1">
            Browse live verified stock online or on WhatsApp.
          </p>
        </div>
        <div className="bg-light-surface-container rounded-2xl p-6 border border-light-outline-variant">
          <span className="font-label text-label-md text-light-on-surface-variant">
            02 • Verify
          </span>
          <h2 className="font-title text-title-lg text-light-on-surface pt-1">
            32-Point Test
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant pt-1">
            Inspect battery health, Face ID, and cameras in person.
          </p>
        </div>
        <div className="bg-light-surface-container rounded-2xl p-6 border border-light-outline-variant">
          <span className="font-label text-label-md text-light-on-surface-variant">
            03 • Pay
          </span>
          <h2 className="font-title text-title-lg text-light-on-surface pt-1">
            UPI, Cash or EMI
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant pt-1">
            Exchange your old phone for an instant discount.
          </p>
        </div>
        <div className="bg-light-surface-container rounded-2xl p-6 border border-light-outline-variant">
          <span className="font-label text-label-md text-light-on-surface-variant">
            04 • Warranty
          </span>
          <h2 className="font-title text-title-lg text-light-on-surface pt-1">
            6-Month Support
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant pt-1">
            Walk out with GST bill and store warranty card.
          </p>
        </div>
      </section>

      {/* Book a Visit + FAQ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Book a Store Visit
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {STORE_ADDRESS}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setBooked(false);
              }}
              placeholder="Your Name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
            />
            <input
              type="tel"
              required
              inputMode="numeric"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setBooked(false);
              }}
              placeholder="WhatsApp Number (+91)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setBooked(false);
                }}
                aria-label="Preferred visit date"
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
              />
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                aria-label="Preferred time slot"
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
              >
                <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                <option value="1:00 PM – 4:00 PM">1:00 PM – 4:00 PM</option>
                <option value="4:00 PM – 6:00 PM">4:00 PM – 6:00 PM</option>
                <option value="6:00 PM – 8:30 PM">6:00 PM – 8:30 PM</option>
              </select>
            </div>
            <input
              type="text"
              value={modelInterest}
              onChange={(e) => setModelInterest(e.target.value)}
              placeholder="Phone model you want to inspect"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer hover:bg-light-primary-container transition-colors"
            >
              Confirm Store Slot
            </button>
          </form>

          {booked && (
            <div className="p-3.5 rounded-xl bg-success-container text-on-success-container font-label text-label-md flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Slot booked for {date} ({timeSlot})! We&apos;ll confirm on WhatsApp shortly.
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-light-surface-container rounded-2xl p-6 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-4">
            {FAQ_ITEMS.map((item, idx) => (
              <div
                key={item.q}
                className={
                  idx > 0 ? 'pt-3.5 border-t border-light-outline-variant' : ''
                }
              >
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.q}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
