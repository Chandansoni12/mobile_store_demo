import React, { useEffect, useState } from 'react';
import { Box, Phone, Smartphone, User } from 'lucide-react';
import { CustomerUser, Language, RouteId } from '../types/store';
import { BRAND_SHOWROOMS, STORE_PHONE, whatsappUrl } from '../data/storeData';

interface HeaderProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  language: Language;
  onToggleLanguage: () => void;
  onOpenLeadModal: () => void;
  currentUser: CustomerUser | null;
  onOpenLoginModal: () => void;
}

function formatCountdown(secondsLeft: number): string {
  const hrs = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
}

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  onNavigate,
  language,
  onToggleLanguage,
  onOpenLeadModal,
  currentUser,
  onOpenLoginModal,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 32 * 60 + 10);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 32 * 60 + 10));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const is3DStoreRoute =
    activeRoute === 'hub' ||
    activeRoute === 'apple' ||
    activeRoute === 'samsung' ||
    activeRoute === 'oneplus' ||
    activeRoute === 'pixel';

  let dealText =
    language === 'hi'
      ? 'आज का ऑफर: जगदलपुर में सभी iPhone पर ₹2,000 की छूट — क्लिक करें'
      : "Today's Deal: Flat ₹2,000 off on all iPhones in Jagdalpur — Click to Unlock";

  if (activeRoute === 'hub') {
    dealText =
      "Today's Deal: Flat ₹2,000 off across Apple, Samsung, OnePlus & Pixel in Jagdalpur";
  } else if (
    activeRoute === 'apple' ||
    activeRoute === 'samsung' ||
    activeRoute === 'oneplus' ||
    activeRoute === 'pixel'
  ) {
    dealText = BRAND_SHOWROOMS[activeRoute].dealBannerText;
  }

  return (
    <>
      {/* Top Deal Strip */}
      <button
        type="button"
        onClick={() => {
          if (is3DStoreRoute) {
            window.open(
              whatsappUrl(
                `Hi Amacho Mobiles Jagdalpur, I want to unlock today's ${activeRoute.toUpperCase()} showroom deal.`
              ),
              '_blank',
              'noopener,noreferrer'
            );
          } else {
            onOpenLeadModal();
          }
        }}
        className="sticky top-0 z-40 w-full bg-light-primary text-light-on-primary px-4 lg:px-6 py-2 flex items-center justify-between sm:justify-center gap-3 cursor-pointer hover:bg-light-primary-container transition-colors"
      >
        <span className="font-label text-label-md sm:text-label-lg truncate">
          {dealText}
        </span>
        <span className="font-mono text-mono-md bg-light-on-primary text-light-primary px-2.5 py-0.5 rounded-full tabular-nums shrink-0">
          {formatCountdown(secondsLeft)}
        </span>
      </button>

      {/* Main Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3.5 flex items-center justify-between gap-4 lg:gap-8">
          <button
            type="button"
            onClick={() => onNavigate(is3DStoreRoute ? 'hub' : 'home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              {is3DStoreRoute ? (
                <Box className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Smartphone className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
            <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
              {is3DStoreRoute ? 'AMACHO 3D STORE' : 'AMACHO MOBILES'}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-label-lg font-label"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeRoute === 'home'
                  ? 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {language === 'hi' ? 'कैटलॉग' : 'Catalog'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                is3DStoreRoute
                  ? 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {language === 'hi' ? '3D शोरूम' : '3D Showrooms'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exchange')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeRoute === 'exchange'
                  ? 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {language === 'hi' ? 'एक्सचेंज' : 'Sell / Exchange'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('trust')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeRoute === 'trust'
                  ? 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {language === 'hi' ? 'स्टोर विज़िट' : 'Trust & Visit'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="whitespace-nowrap shrink-0 cursor-pointer text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Admin
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenLoginModal}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentUser
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span>
                {currentUser ? currentUser.name.split(' ')[0] : 'Login'}
              </span>
            </button>
            {!is3DStoreRoute ? (
              <button
                type="button"
                onClick={onToggleLanguage}
                className="px-2.5 sm:px-3 py-2 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm sm:text-label-md whitespace-nowrap shrink-0 cursor-pointer hover:bg-light-surface-container-high transition-colors"
              >
                {language === 'en' ? 'EN | हिं' : 'हिं | EN'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hidden sm:inline-flex px-3.5 py-2 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer hover:bg-light-surface-container-high transition-colors"
              >
                Main Store
              </button>
            )}
            <a
              href={`tel:${STORE_PHONE}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 hover:bg-light-primary-container transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Store</span>
            </a>
          </div>
        </div>

        {/* 3D Store Brand Sub-Rail when inside 3D Showrooms */}
        {is3DStoreRoute && (
          <nav
            aria-label="Brand stores"
            className="bg-light-surface-container-low border-t border-light-outline-variant px-4 lg:px-6 py-2.5"
          >
            <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
              {(
                [
                  { id: 'hub', label: 'All Brands' },
                  { id: 'apple', label: 'Apple' },
                  { id: 'samsung', label: 'Samsung' },
                  { id: 'oneplus', label: 'OnePlus' },
                  { id: 'pixel', label: 'Google Pixel' },
                ] as const
              ).map((item) => {
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
