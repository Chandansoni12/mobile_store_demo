import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { PhoneModel } from '../types/store';
import {
  formatINR,
  QUALITY_CHECK_CATEGORIES,
  STORE_PHONE,
  whatsappUrl,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

interface PhoneDetailModalProps {
  phone: PhoneModel | null;
  onClose: () => void;
  onReserveLead: (payload: {
    customerName: string;
    phone: string;
    interestedModel: string;
    source: string;
  }) => void;
  onBookVisit: () => void;
}

export const PhoneDetailModal: React.FC<PhoneDetailModalProps> = ({
  phone,
  onClose,
  onReserveLead,
  onBookVisit,
}) => {
  const [showReserveForm, setShowReserveForm] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'Store Pickup (Gol Bazar)' | 'Jagdalpur Home Delivery'>('Store Pickup (Gol Bazar)');
  const [paymentMode, setPaymentMode] = useState<'UPI / Cash' | 'Zero-Down EMI'>('UPI / Cash');
  const [reserved, setReserved] = useState(false);

  useEffect(() => {
    setReserved(false);
    setShowReserveForm(true);
  }, [phone?.id]);

  if (!phone) return null;

  const savingsPct = Math.round(((phone.mrp - phone.price) / phone.mrp) * 100);
  const estEmi = Math.round(phone.price / 6);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    onReserveLead({
      customerName: customerName.trim(),
      phone: customerPhone.trim(),
      interestedModel: `ORDER: ${phone.name} (${phone.storage}) • ${formatINR(phone.price)} • ${deliveryMode} • ${paymentMode}`,
      source: 'Direct Order',
    });
    setReserved(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-detail-title"
      className="fixed inset-0 z-50 bg-light-on-surface/65 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      <div className="bg-light-surface rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl border border-light-outline-variant flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-light-surface border-b border-light-outline-variant px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
              {phone.grade} • 32/32 Passed
            </span>
            <h2
              id="phone-detail-title"
              className="font-headline text-title-lg sm:text-headline-md text-light-on-surface truncate"
            >
              {phone.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close phone details"
            className="p-2 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Image + Quick Metrics */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl bg-light-surface-container border border-light-outline-variant p-4 flex items-center justify-center">
              <SafeImage
                src={phone.image}
                alt={phone.name}
                fallbackLabel={phone.name}
                className="w-full h-64 object-contain rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-success font-label text-label-sm">
                  <BatteryCharging className="w-4 h-4" aria-hidden="true" />
                  <span>Battery Health</span>
                </div>
                <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                  {phone.batteryHealth}%
                </p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-light-on-surface-variant font-label text-label-sm">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Store Warranty</span>
                </div>
                <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                  {phone.warrantyMonths} Months
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Highlights, Reserve & 32-Point Summary */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div>
              <p className="font-label text-label-md text-light-on-surface-variant">
                {phone.brand} · {phone.storage} · {phone.color}
              </p>
              <div className="flex flex-wrap items-baseline gap-3 mt-1">
                <span className="font-headline text-display-lg-mobile sm:text-headline-lg text-light-on-surface tabular-nums">
                  {formatINR(phone.price)}
                </span>
                <span className="font-body text-body-lg text-light-outline line-through tabular-nums">
                  {formatINR(phone.mrp)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm tabular-nums">
                  Save {savingsPct}%
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1 tabular-nums">
                Zero-down EMI from {formatINR(estEmi)}/mo at Gol Bazar, Jagdalpur ·{' '}
                {phone.inStock ? `${phone.stockCount} unit(s) ready` : 'Waitlist'}
              </p>
            </div>

            {/* Highlights */}
            <div className="bg-light-surface-container rounded-xl p-4 flex flex-col gap-2">
              <span className="font-title text-title-md text-light-on-surface">
                Verified Unit Highlights
              </span>
              <ul className="flex flex-col gap-1.5">
                {phone.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant">
                  <Smartphone className="w-4 h-4 text-light-on-surface shrink-0" aria-hidden="true" />
                  <span>
                    {phone.boxIncluded ? 'Original Box & Cable Included' : 'GST Bill & Adapter Included'} ·{' '}
                    {phone.imeiVerified ? 'IMEI Clean Verified' : 'Pending'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={whatsappUrl(
                  `Hi Amacho Mobiles Jagdalpur, is ${phone.name} (${phone.storage}, ${phone.color}) at ${formatINR(phone.price)} available?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md text-center"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
              <button
                type="button"
                onClick={() => setShowReserveForm((v) => !v)}
                className="py-3 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-md text-center cursor-pointer hover:bg-light-primary-container transition-colors"
              >
                Order / Reserve
              </button>
              <a
                href={`tel:${STORE_PHONE}`}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md text-center"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Store</span>
              </a>
            </div>

            {/* Inline Quick Order / Reserve Form */}
            {showReserveForm && (
              <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4">
                {reserved ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-on-success-container bg-success-container p-3.5 rounded-lg">
                    <div>
                      <span className="font-title text-title-md block">
                        Order Reserved for {customerName}!
                      </span>
                      <span className="font-body text-body-md block mt-0.5">
                        {phone.name} ({formatINR(phone.price)}) · {deliveryMode}. Our Gol Bazar team will message {customerPhone} on WhatsApp shortly.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onBookVisit}
                      className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0 cursor-pointer"
                    >
                      Pick Visit Slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleReserve} className="flex flex-col gap-2.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Quick Order / 24-Hr Free Hold (No Advance Needed)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Full Name"
                        className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                      />
                      <input
                        type="tel"
                        required
                        inputMode="numeric"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Mobile / WhatsApp (+91)"
                        className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                      />
                      <select
                        value={deliveryMode}
                        onChange={(e) =>
                          setDeliveryMode(
                            e.target.value as 'Store Pickup (Gol Bazar)' | 'Jagdalpur Home Delivery'
                          )
                        }
                        aria-label="Delivery mode"
                        className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                      >
                        <option value="Store Pickup (Gol Bazar)">Store Pickup (Gol Bazar)</option>
                        <option value="Jagdalpur Home Delivery">Jagdalpur Home Delivery</option>
                      </select>
                      <select
                        value={paymentMode}
                        onChange={(e) =>
                          setPaymentMode(e.target.value as 'UPI / Cash' | 'Zero-Down EMI')
                        }
                        aria-label="Payment mode"
                        className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                      >
                        <option value="UPI / Cash">Pay via UPI / Cash</option>
                        <option value="Zero-Down EMI">Zero-Down EMI ({formatINR(estEmi)}/mo)</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer hover:bg-light-primary-container transition-colors"
                    >
                      Confirm Order / Reserve Now
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* 32-Point Hardware Audit Summary */}
            <div className="border-t border-light-outline-variant pt-4">
              <h3 className="font-title text-title-md text-light-on-surface mb-2.5">
                32-Point Jagdalpur Lab Checklist (Passed)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUALITY_CHECK_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-3"
                  >
                    <p className="font-label text-label-md text-light-on-surface">
                      {cat.title}
                    </p>
                    <ul className="mt-1.5 flex flex-col gap-1">
                      {cat.items.slice(0, 2).map((line) => (
                        <li
                          key={line}
                          className="font-body text-label-md text-light-on-surface-variant"
                        >
                          • {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
