import React from 'react';
import {
  ArrowLeftRight,
  Box,
  Home,
  MessageCircle,
  ShieldCheck,
  User,
} from 'lucide-react';
import { CustomerUser, RouteId } from '../types/store';
import { whatsappUrl } from '../data/storeData';

interface MobileBottomNavProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  currentUser: CustomerUser | null;
  onOpenLoginModal: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeRoute,
  onNavigate,
  currentUser,
  onOpenLoginModal,
}) => {
  const is3D =
    activeRoute === 'hub' ||
    activeRoute === 'apple' ||
    activeRoute === 'samsung' ||
    activeRoute === 'oneplus' ||
    activeRoute === 'pixel';

  if (activeRoute === 'admin') {
    return null;
  }

  return (
    <>
      {/* Desktop Floating WhatsApp Pill */}
      <a
        href={whatsappUrl(
          'Hi Amacho Mobiles Jagdalpur, I need help choosing a phone.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 px-5 py-3.5 rounded-full bg-whatsapp text-on-whatsapp shadow-lg font-label text-label-lg hover:opacity-95 transition-opacity"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </a>

      {/* Mobile Native App Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface/95 backdrop-blur-md border-t border-light-outline-variant px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] grid grid-cols-5 gap-1"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl font-label text-[11px] cursor-pointer ${
            activeRoute === 'home'
              ? 'text-light-primary bg-light-surface-container'
              : 'text-light-on-surface-variant'
          }`}
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('hub')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl font-label text-[11px] cursor-pointer ${
            is3D
              ? 'text-light-primary bg-light-surface-container'
              : 'text-light-on-surface-variant'
          }`}
        >
          <Box className="w-5 h-5" aria-hidden="true" />
          <span>3D Store</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exchange')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl font-label text-[11px] cursor-pointer ${
            activeRoute === 'exchange'
              ? 'text-light-primary bg-light-surface-container'
              : 'text-light-on-surface-variant'
          }`}
        >
          <ArrowLeftRight className="w-5 h-5" aria-hidden="true" />
          <span>Exchange</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('trust')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl font-label text-[11px] cursor-pointer ${
            activeRoute === 'trust'
              ? 'text-light-primary bg-light-surface-container'
              : 'text-light-on-surface-variant'
          }`}
        >
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          <span>Visit</span>
        </button>

        <button
          type="button"
          onClick={onOpenLoginModal}
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl font-label text-[11px] cursor-pointer ${
            currentUser
              ? 'text-success bg-success-container/50'
              : 'text-light-on-surface-variant'
          }`}
        >
          <User className="w-5 h-5" aria-hidden="true" />
          <span className="truncate max-w-[56px]">
            {currentUser ? currentUser.name.split(' ')[0] : 'Account'}
          </span>
        </button>
      </nav>
    </>
  );
};
