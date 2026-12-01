import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  EXCHANGE_BASE_VALUES,
  formatINR,
  whatsappUrl,
} from '../data/storeData';

interface SellExchangeViewProps {
  onSubmitExchangeLead: (payload: {
    customerName: string;
    phone: string;
    interestedModel: string;
    source: string;
  }) => void;
}

export const SellExchangeView: React.FC<SellExchangeViewProps> = ({
  onSubmitExchangeLead,
}) => {
  const brands = Object.keys(EXCHANGE_BASE_VALUES);
  const [brand, setBrand] = useState<string>('Apple');
  const models = Object.keys(EXCHANGE_BASE_VALUES[brand]);
  const [model, setModel] = useState<string>(models[0]);
  const [storage, setStorage] = useState<'128GB' | '256GB' | '512GB'>('128GB');
  const [condition, setCondition] = useState<'flawless' | 'good' | 'fair'>('flawless');
  const [hasBoxAndBill, setHasBoxAndBill] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    const nextModels = Object.keys(EXCHANGE_BASE_VALUES[nextBrand]);
    setModel(nextModels[0]);
  };

  const estimatedPrice = useMemo(() => {
    const base = EXCHANGE_BASE_VALUES[brand]?.[model] ?? 18000;
    const storageBonus = storage === '256GB' ? 2500 : storage === '512GB' ? 5000 : 0;
    const condMultiplier =
      condition === 'flawless' ? 1 : condition === 'good' ? 0.88 : 0.72;
    const boxBonus = hasBoxAndBill ? 1500 : 0;
    return Math.round((base + storageBonus) * condMultiplier + boxBonus);
  }, [brand, model, storage, condition, hasBoxAndBill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    onSubmitExchangeLead({
      customerName: customerName.trim(),
      phone: phone.trim(),
      interestedModel: `Sell ${model} (${storage}) • Est ${formatINR(estimatedPrice)}`,
      source: 'Exchange Form',
    });
    setSubmitted(true);
  };

  return (
    <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-28 flex flex-col gap-10">
      {/* Hero Banner */}
      <section className="bg-light-primary text-light-on-primary rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="self-start px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
            5-Minute Valuation • Instant Cash or Upgrade
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-balance">
            Sell or Exchange Your Phone in Jagdalpur
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-light-surface-dim">
            Get top market value for your old iPhone, Samsung, OnePlus, or Pixel at our Gol Bazar counter. Upgrade today or take instant UPI payout.
          </p>
        </div>
        <div className="bg-light-surface text-light-on-surface rounded-2xl p-5 shrink-0 min-w-[240px]">
          <span className="font-label text-label-md text-light-on-surface-variant block">
            Estimated Exchange Value
          </span>
          <span className="font-headline text-display-lg text-light-on-surface tabular-nums block mt-1">
            {formatINR(estimatedPrice)}
          </span>
          <span className="font-label text-label-sm text-success">
            + ₹1,500 Upgrade Bonus on iPhones
          </span>
        </div>
      </section>

      {/* Calculator & Lead Submission */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-2xl p-6 flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            1. Select Device &amp; Condition
          </h2>

          {/* Brand Selection */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Brand
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => handleBrandChange(b)}
                  className={`py-2.5 px-3 rounded-xl font-label text-label-md cursor-pointer transition-colors ${
                    brand === b
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Model & Storage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Model
              </span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
              >
                {models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Storage
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['128GB', '256GB', '512GB'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStorage(st)}
                    className={`py-2.5 rounded-lg font-label text-label-md cursor-pointer ${
                      storage === st
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Condition */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Physical Condition
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'flawless', title: 'Flawless', desc: 'Zero scratches, original screen' },
                  { id: 'good', title: 'Good', desc: 'Minor usage marks, 100% working' },
                  { id: 'fair', title: 'Fair', desc: 'Visible wear or lower battery' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCondition(c.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                    condition === c.id
                      ? 'border-light-primary bg-light-surface-container'
                      : 'border-light-outline-variant bg-light-surface'
                  }`}
                >
                  <span className="font-title text-title-md text-light-on-surface block">
                    {c.title}
                  </span>
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    {c.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Box & Bill */}
          <label className="flex items-center gap-3 p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
            <input
              type="checkbox"
              checked={hasBoxAndBill}
              onChange={(e) => setHasBoxAndBill(e.target.checked)}
              className="w-4 h-4 rounded text-light-primary focus:ring-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface">
              I have Original Box &amp; GST Bill (+₹1,500 value)
            </span>
          </label>
        </div>

        {/* Right Form: Lock Quote */}
        <div className="lg:col-span-5 bg-light-surface-container rounded-2xl p-6 flex flex-col gap-4 border border-light-outline-variant">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            2. Lock Your Quote
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {model} ({storage}) · Estimated payout{' '}
            <strong className="text-light-on-surface tabular-nums">
              {formatINR(estimatedPrice)}
            </strong>
          </p>

          {submitted ? (
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl bg-success-container text-on-success-container flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-title-md">Quote Locked!</p>
                  <p className="font-body text-body-md mt-1">
                    Our Gol Bazar desk received your request for {model} ({formatINR(estimatedPrice)}). Bring your phone &amp; ID anytime between 10:30 AM – 9:00 PM.
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl(
                  `Hi Amacho Mobiles Jagdalpur, I want to sell/exchange my ${model} (${storage}). Estimated quote: ${formatINR(estimatedPrice)}. Name: ${customerName}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Quote on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
              />
              <input
                type="tel"
                required
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp Number (+91)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-md"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-light-primary-container transition-colors"
              >
                <span>Lock {formatINR(estimatedPrice)} Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
