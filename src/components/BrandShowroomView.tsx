import React from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { PhoneModel } from '../types/store';
import {
  BRAND_SHOWROOMS,
  formatINR,
  STORE_PHONE,
  whatsappUrl,
} from '../data/storeData';
import { SafeImage } from './SafeImage';
import { ThreeDStageCard } from './ThreeDStageCard';

interface BrandShowroomViewProps {
  showroomId: 'apple' | 'samsung' | 'oneplus' | 'pixel';
  phones: PhoneModel[];
  onSelectPhone: (phone: PhoneModel) => void;
}

export const BrandShowroomView: React.FC<BrandShowroomViewProps> = ({
  showroomId,
  phones,
  onSelectPhone,
}) => {
  const meta = BRAND_SHOWROOMS[showroomId];
  const isDarkHero = showroomId === 'samsung' || showroomId === 'pixel';
  const brandPhones = phones.filter((p) => p.brand === meta.brand && p.inStock);

  return (
    <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-28 flex flex-col gap-10 lg:gap-12">
      {/* Brand 3D Hero */}
      <section
        className={`rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
          isDarkHero
            ? 'bg-light-primary text-light-on-primary'
            : 'bg-light-surface-container text-light-on-surface'
        }`}
      >
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full font-label text-label-md ${
                isDarkHero
                  ? 'bg-warning-container text-on-warning-container'
                  : 'bg-light-primary text-light-on-primary'
              }`}
            >
              {meta.pillBadge}
            </span>
            <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">
              {meta.secondaryBadge}
            </span>
          </div>

          <h1
            className={`font-headline text-display-lg-mobile sm:text-display-lg text-balance ${
              isDarkHero ? 'text-light-on-primary' : 'text-light-on-surface'
            }`}
          >
            {meta.heroTitle}
          </h1>

          <p
            className={`font-body text-body-md sm:text-body-lg ${
              isDarkHero ? 'text-light-surface-dim' : 'text-light-on-surface-variant'
            }`}
          >
            {meta.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href="#brand-catalog"
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-label text-label-lg ${
                isDarkHero
                  ? 'bg-light-surface text-light-on-surface'
                  : 'bg-light-primary text-light-on-primary'
              }`}
            >
              <span>{meta.ctaLabel}</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl(
                `Hi Amacho Mobiles Jagdalpur, send ${meta.brand} stock.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{meta.whatsappDeskLabel}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ThreeDStageCard
            variant={isDarkHero ? 'dark' : 'light'}
            image={meta.stageImage}
            imageAlt={`${meta.displayName} 3D render`}
            topTag={meta.stageTopTag}
            bottomTag={meta.stageBottomTag}
            bottomTone={meta.stageBottomTone}
            labelText="3D Angle Preview:"
            specs={
              showroomId === 'apple'
                ? ['A17 Pro / A16', 'Face ID & TrueTone', '88%+ Battery']
                : showroomId === 'samsung'
                ? ['200MP + S-Pen', '120Hz AMOLED', 'Zero Burn-In']
                : showroomId === 'oneplus'
                ? ['100W SuperVOOC', 'Hasselblad Optics', 'Zero Green-Line']
                : ['Google Tensor AI', '5x Telephoto', 'Clean Android 15']
            }
          />
        </div>
      </section>

      {/* Brand 4-Phone Grid */}
      <section id="brand-catalog" className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            {meta.catalogTitle}
          </h2>
          <span className="font-label text-label-lg text-light-on-surface-variant tabular-nums">
            {brandPhones.length} Verified Models
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
          {brandPhones.map((phone) => {
            const badgeStyle =
              phone.badgeTone === 'success'
                ? 'bg-success-container text-on-success-container'
                : phone.badgeTone === 'warning'
                ? 'bg-warning-container text-on-warning-container'
                : 'bg-light-surface-container text-light-on-surface';

            return (
              <article
                key={phone.id}
                className="bg-light-surface border border-light-outline-variant rounded-xl p-2.5 sm:p-4 shadow-sm flex flex-col justify-between gap-2.5 sm:gap-4 h-full transition-transform duration-150 hover:-translate-y-1"
              >
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPhone(phone)}
                    className="w-full h-32 sm:h-44 rounded-lg overflow-hidden bg-light-surface-container cursor-pointer"
                  >
                    <SafeImage
                      src={phone.image}
                      alt={phone.name}
                      fallbackLabel={phone.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-1 pt-1">
                    <span className="font-label text-label-sm sm:text-label-md text-light-on-surface-variant truncate">
                      {phone.ramOrBatteryLabel}
                    </span>
                    <span
                      className={`px-1.5 sm:px-2 py-0.5 rounded-full font-label text-[10px] sm:text-label-sm shrink-0 ${badgeStyle}`}
                    >
                      {phone.badgeText}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface truncate">
                    {phone.name}
                  </h3>
                  <p className="font-body text-label-md sm:text-body-md text-light-on-surface-variant truncate">
                    {phone.tagline}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="font-headline text-title-lg sm:text-headline-md text-light-on-surface tabular-nums">
                      {formatINR(phone.price)}
                    </span>
                    <span className="font-body text-label-sm sm:text-body-md text-light-outline line-through tabular-nums">
                      {formatINR(phone.mrp)}
                    </span>
                  </div>
                  <footer className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-2 border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => onSelectPhone(phone)}
                      className="py-2 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm sm:text-label-md text-center cursor-pointer hover:bg-light-surface-container"
                    >
                      Order
                    </button>
                    <a
                      href={whatsappUrl(
                        `Hi Amacho Mobiles Jagdalpur, I am interested in ${phone.name} (${phone.storage}) at ${formatINR(phone.price)}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 rounded-md bg-whatsapp text-on-whatsapp font-label text-label-sm sm:text-label-md text-center"
                    >
                      Chat
                    </a>
                    <a
                      href={`tel:${STORE_PHONE}`}
                      className="hidden sm:block py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md text-center"
                    >
                      Call
                    </a>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
