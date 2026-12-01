import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { whatsappUrl } from '../data/storeData';

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitLead: (payload: {
    customerName: string;
    phone: string;
    interestedModel: string;
    source: string;
  }) => void;
}

export const LeadModal: React.FC<LeadModalProps> = ({
  open,
  onClose,
  onSubmitLead,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [model, setModel] = useState('iPhone 14 Pro (128GB)');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSubmitLead({
      customerName: name.trim(),
      phone: phone.trim(),
      interestedModel: model,
      source: 'Deal Popup',
    });
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
    >
      <div className="bg-light-surface rounded-2xl w-full max-w-md p-6 flex flex-col gap-4 shadow-xl border border-light-outline-variant">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="lead-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Unlock ₹2,000 Off + Care Kit
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Valid today at Gol Bazar, Jagdalpur showroom.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close"
            className="p-1.5 rounded-full text-light-outline hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col gap-4 py-2">
            <div className="p-4 rounded-xl bg-success-container text-on-success-container flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-body-md">
                <p className="font-title text-title-md">Deal Unlocked for {name}!</p>
                <p className="mt-1">
                  Your ₹2,000 off voucher for {model} is saved. Show this at Gol Bazar or continue on WhatsApp.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl(
                  `Hi Amacho Mobiles Jagdalpur, I unlocked the ₹2,000 Off deal for ${model}. Name: ${name}, Phone: ${phone}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg text-center"
              >
                Open WhatsApp
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
            <input
              type="tel"
              required
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="WhatsApp Number (+91)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              aria-label="Preferred phone model"
              className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
            >
              <option value="iPhone 14 Pro (128GB)">iPhone 14 Pro (128GB)</option>
              <option value="iPhone 15 Pro (256GB)">iPhone 15 Pro (256GB)</option>
              <option value="Galaxy S23 Ultra (256GB)">Galaxy S23 Ultra (256GB)</option>
              <option value="OnePlus 11 5G (256GB)">OnePlus 11 5G (256GB)</option>
              <option value="Pixel 7 Pro 5G (128GB)">Pixel 7 Pro 5G (128GB)</option>
            </select>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer hover:bg-light-primary-container transition-colors mt-1"
            >
              Claim Deal on WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
