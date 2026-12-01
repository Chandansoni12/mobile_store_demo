import React from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PhoneModel, RouteId } from '../types/store';
import {
  BRAND_SHOWROOMS,
  formatINR,
  IMAGES,
  whatsappUrl,
} from '../data/storeData';
import { SafeImage } from './SafeImage';
import { ThreeDStageCard } from './ThreeDStageCard';

interface ThreeDHubViewProps {
  phones: PhoneModel[];
  onNavigate: (route: RouteId) => void;
}

export const ThreeDHubView: React.FC<ThreeDHubViewProps> = ({
  phones,
  onNavigate,
}) => {
  const showrooms = [
    BRAND_SHOWROOMS.apple,
    BRAND_SHOWROOMS.samsung,
    BRAND_SHOWROOMS.oneplus,
    BRAND_SHOWROOMS.pixel,
  ];

  const totalUnits = phones.filter((p) => p.inStock && p.brand !== 'Xiaomi').length;

  return (
    <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-28 flex flex-col gap-10 lg:gap-12">
      {/* 3D Showroom Hero */}
      <section className="bg-light-primary text-light-on-primary rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">
              Interactive 3D Showroom
            </span>
            <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">
              32-Point Verified
            </span>
          </div>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-primary text-balance">
            Every Brand. Showcased in 3D.
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-light-surface-dim">
            Step into our dedicated brand showrooms for Apple, Samsung, OnePlus, and Google Pixel. Every phone includes a 6-month Jagdalpur store warranty.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('apple')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface text-light-on-surface font-label text-label-lg cursor-pointer hover:bg-light-surface-container transition-colors"
            >
              <span>Explore Apple Store</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl(
                "Hi Amacho Mobiles Jagdalpur, please share today's stock list."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Stock List</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ThreeDStageCard
            variant="dark"
            image={IMAGES.store3dHeroLineup}
            imageAlt="3D isometric flagship smartphone lineup"
            topTag="4 Dedicated Brand Showrooms"
            bottomTag="Up to 50% Off MRP"
            bottomTone="success"
            labelText="Rotate 3D Stage:"
            specs={['Apple • Samsung', 'OnePlus • Pixel', '6-Mo Store Warranty']}
          />
        </div>
      </section>

      {/* 4 Dedicated Brand Showrooms Grid */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
              Dedicated Brand Store Pages
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select a brand to view its exclusive 3D hardware showcase and verified models.
            </p>
          </div>
          <span className="font-label text-label-lg text-light-on-surface-variant tabular-nums">
            {totalUnits} Certified Models Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {showrooms.map((meta) => {
            const brandCount = phones.filter(
              (p) => p.brand === meta.brand && p.inStock
            ).length;
            const badgeClass =
              meta.hubBadgeTone === 'warning'
                ? 'bg-warning-container text-on-warning-container'
                : meta.hubBadgeTone === 'success'
                ? 'bg-success-container text-on-success-container'
                : 'bg-light-surface-container text-light-on-surface';

            return (
              <button
                key={meta.id}
                type="button"
                onClick={() => onNavigate(meta.id)}
                className="text-left bg-light-surface border border-light-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between gap-4 h-full transition-transform duration-150 hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex flex-col gap-4 w-full">
                  <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-4 flex items-center justify-center h-56">
                    <div className="w-32 rounded-[22px] p-1.5 bg-gradient-to-b from-zinc-600 to-zinc-900 shadow-2xl ring-1 ring-white/20 transform -rotate-3 transition-transform duration-200 group-hover:rotate-0">
                      <div className="rounded-[17px] overflow-hidden bg-black aspect-[3/4.2]">
                        <SafeImage
                          src={meta.stageImage}
                          alt={`${meta.shortName} 3D showcase`}
                          fallbackLabel={meta.hubTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white text-zinc-950 font-label text-label-md shadow-sm">
                      {meta.shortName}
                    </span>
                    <span
                      className={`absolute top-3 right-3 px-3 py-1 rounded-full font-label text-label-md shadow-sm ${badgeClass}`}
                    >
                      {brandCount} Models Ready
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {meta.hubTitle}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {meta.hubDescription}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant w-full">
                  <span className="font-title text-title-md text-light-on-surface tabular-nums">
                    From {formatINR(meta.startingPrice)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface">
                    <span>{meta.hubCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Gol Bazar Store Assurance Strip */}
      <section className="bg-light-surface-container rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-title text-title-lg text-light-on-surface">
            Gol Bazar Store Guarantee
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Inspect any phone in person at Main Road, Gol Bazar, Jagdalpur. GST invoice, IMEI check, and instant exchange included.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('exchange')}
            className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
          >
            Exchange Phone
          </button>
          <a
            href={whatsappUrl(
              'Hi Amacho Mobiles Jagdalpur, I want to visit your store.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md"
          >
            WhatsApp Store
          </a>
        </div>
      </section>
    </main>
  );
};
