import React, { useState } from 'react';
import { CheckCircle2, LogOut, Smartphone, User, X } from 'lucide-react';
import { CustomerUser } from '../types/store';

interface CustomerLoginModalProps {
  open: boolean;
  welcomeMode?: boolean;
  currentUser: CustomerUser | null;
  onClose: () => void;
  onLogin: (payload: { name: string; phone: string }) => void;
  onLogout: () => void;
}

export const CustomerLoginModal: React.FC<CustomerLoginModalProps> = ({
  open,
  welcomeMode = false,
  currentUser,
  onClose,
  onLogin,
  onLogout,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onLogin({
      name: name.trim(),
      phone: phone.trim(),
    });
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-login-title"
      className="fixed inset-0 z-50 bg-light-on-surface/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="bg-light-surface rounded-t-3xl sm:rounded-2xl w-full max-w-md p-6 flex flex-col gap-5 shadow-2xl border border-light-outline-variant">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <User className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="customer-login-title"
                className="font-headline text-title-lg sm:text-headline-md text-light-on-surface"
              >
                {currentUser
                  ? 'Your Amacho Account'
                  : welcomeMode
                  ? 'Welcome to Amacho Mobiles'
                  : 'Customer Sign In'}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {currentUser
                  ? 'Signed in for instant orders & VIP deals'
                  : 'Enter your name and mobile number to continue'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full text-light-outline hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {currentUser ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-success-container text-on-success-container p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-title text-title-md">{currentUser.name}</p>
                <p className="font-body text-body-md tabular-nums mt-0.5">
                  {currentUser.phone}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-error font-label text-label-lg inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-light-error-container/30"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Your Name
              </span>
              <input
                type="text"
                required
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Mobile Number
              </span>
              <div className="relative">
                <Smartphone
                  className="w-4 h-4 text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer hover:bg-light-primary-container transition-colors mt-1"
            >
              Continue to Store
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
