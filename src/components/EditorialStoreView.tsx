import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { BrandName, Language, PhoneModel, RouteId } from '../types/store';
import {
  formatINR,
  HERO_REEL_SLIDES,
  IMAGES,
  QUALITY_CHECK_CATEGORIES,
  STORE_ADDRESS,
  STORE_PHONE,
  whatsappUrl,
} from '../data/storeData';
import { SafeImage } from './SafeImage';

interface EditorialStoreViewProps {
  phones: PhoneModel[];
  language: Language;
  onNavigate: (route: RouteId) => void;
  onSelectPhone: (phone: PhoneModel) => void;
}

const BRAND_TILES: Array<{
  brand: 'All' | BrandName;
  label: string;
  image?: string;
  showroomRoute?: RouteId;
}> = [
  { brand: 'All', label: 'All Brands', showroomRoute: 'hub' },
  { brand: 'Apple', label: 'Apple', image: IMAGES.iphone14Pro, showroomRoute: 'apple' },
  { brand: 'Samsung', label: 'Samsung', image: IMAGES.samsungS23Ultra, showroomRoute: 'samsung' },
  { brand: 'OnePlus', label: 'OnePlus', image: IMAGES.oneplus11, showroomRoute: 'oneplus' },
  { brand: 'Google', label: 'Google Pixel', image: IMAGES.pixel7Pro, showroomRoute: 'pixel' },
  { brand: 'Xiaomi', label: 'Xiaomi', image: IMAGES.xiaomi13Pro },
];

export const EditorialStoreView: React.FC<EditorialStoreViewProps> = ({
  phones,
  language,
  onNavigate,
  onSelectPhone,
}) => {
  const [activeBrand, setActiveBrand] = useState<'All' | BrandName>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  useEffect(() => {
    if (!reelPlaying) return;
    const timer = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % HERO_REEL_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reelPlaying]);

  const filteredPhones = phones.filter((phone) => {
    if (!phone.inStock) return false;
    const matchesBrand = activeBrand === 'All' || phone.brand === activeBrand;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      phone.name.toLowerCase().includes(q) ||
      phone.brand.toLowerCase().includes(q) ||
      phone.color.toLowerCase().includes(q) ||
      phone.storage.toLowerCase().includes(q);
    if (activeBrand === 'All' && !q) {
      return Boolean(phone.featuredOnHome);
    }
    return matchesBrand && matchesSearch;
  });

  const activeTile = BRAND_TILES.find((t) => t.brand === activeBrand);

  const copy =
    language === 'hi'
      ? {
          badge: 'जगदलपुर का #1 सर्टिफाइड यूज़्ड फोन स्टोर',
          heroTitle: 'प्रीमियम फोन। आधी कीमत।',
          heroSub: 'भरोसेमंद गुणवत्ता। जगदलपुर में 32-पॉइंट जांच और 6 महीने की वारंटी।',
          browseCta: 'फोन देखें',
          catalogHeading: 'जगदलपुर में सत्यापित स्टॉक',
          testedTitle: 'टिकाऊ और जाँचा हुआ।',
          testedBody: 'हर डिवाइस 32-पॉइंट हार्डवेयर जांच के बाद गोल बाजार स्टोर से GST बिल के साथ मिलता है।',
        }
      : {
          badge: "Jagdalpur's #1 Certified Used Phone Store",
          heroTitle: 'Premium Phones. Half the Price.',
          heroSub: 'Built for value. 32-point checked & 6-month warranty in Jagdalpur.',
          browseCta: 'Browse Phones',
          catalogHeading: 'Verified Stock in Jagdalpur',
          testedTitle: 'Tested to last.',
          testedBody:
            'Every device passes our 32-point hardware check and includes a GST bill at our Gol Bazar store.',
        };

  return (
    <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-28 flex flex-col gap-10 lg:gap-12">
      {/* Hero with Visible Animated Multi-Phone Showcase Background */}
      <section className="relative overflow-hidden rounded-2xl bg-zinc-950 text-white min-h-[310px] sm:min-h-[460px] p-4 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 sm:gap-8 shadow-xl">
        <div className="absolute inset-0 z-0 pointer-events-none">
          {HERO_REEL_SLIDES.map((slide, idx) => (
            <SafeImage
              key={slide.label}
              src={slide.src}
              alt={slide.label}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                idx === reelIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {/* Directional gradient so the phone photography stays clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        </div>

        {/* Top Bar inside Hero */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-warning-container/95 text-on-warning-container font-label text-label-sm sm:text-label-md shadow-sm">
            {copy.badge}
          </span>
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15">
              {HERO_REEL_SLIDES.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setReelIndex(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === reelIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setReelPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white font-label text-label-sm sm:text-label-md cursor-pointer hover:bg-black/65 transition-colors"
            >
              {reelPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Showcase Reel</span>
            </button>
          </div>
        </div>

        {/* Clean Center-Bottom Headline & Primary CTAs (leaves upper/mid background open) */}
        <div className="relative z-10 flex flex-col gap-5 pt-10 sm:pt-14">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-white text-balance drop-shadow-sm">
              {copy.heroTitle}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-zinc-200 max-w-xl">
              {copy.heroSub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="#catalog"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white text-zinc-950 font-label text-label-lg whitespace-nowrap shadow-md hover:bg-zinc-100 transition-colors"
            >
              <span>{copy.browseCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl(
                'Hi Amacho Mobiles Jagdalpur, I want to check available phones.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg whitespace-nowrap shadow-md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-white font-label text-label-md hover:bg-black/65 transition-colors cursor-pointer"
            >
              <span>3D Showrooms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Compact Frosted Trust Strip (replaces overcrowded multi-card grid) */}
          <div className="bg-black/45 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-label-sm sm:text-label-md">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-zinc-100">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>32-Point Checked · 6-Mo Warranty</span>
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <button
                type="button"
                onClick={() => onNavigate('trust')}
                className="hover:underline cursor-pointer text-zinc-200"
              >
                4.9★ Rated · 1000+ Jagdalpur Buyers
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('exchange')}
              className="inline-flex items-center gap-1.5 text-amber-300 font-label hover:underline cursor-pointer"
            >
              <span>Exchange Old Phone</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Circular Brand Row + Searchable Catalog */}
      <section id="catalog" className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
              {copy.catalogHeading}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              Tap a brand to filter or step into its dedicated 3D showroom.
            </p>
          </div>

          <label className="relative flex items-center w-full sm:w-80">
            <Search
              className="w-4 h-4 absolute left-3.5 text-light-outline"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search iPhone 14, S23 Ultra, Pixel..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
          </label>
        </div>

        {/* Circular Brand Tiles (Horizontal swipe on mobile, 6-col grid on desktop) */}
        <div className="flex overflow-x-auto gap-2.5 pb-1 sm:grid sm:grid-cols-6 sm:gap-4">
          {BRAND_TILES.map((tile) => {
            const isSelected = activeBrand === tile.brand;
            return (
              <button
                key={tile.brand}
                type="button"
                onClick={() => setActiveBrand(tile.brand)}
                className={`shrink-0 w-24 sm:w-auto flex flex-col items-center gap-2 p-2.5 sm:p-3 rounded-2xl transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-light-surface-container-high ring-2 ring-light-primary'
                    : 'bg-light-surface-container hover:bg-light-surface-container-high'
                }`}
              >
                {tile.image ? (
                  <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-light-surface p-1.5 sm:p-2 flex items-center justify-center overflow-hidden">
                    <SafeImage
                      src={tile.image}
                      alt={tile.label}
                      className="w-full h-full object-contain"
                    />
                  </span>
                ) : (
                  <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-md sm:text-label-lg">
                    All
                  </span>
                )}
                <span className="font-label text-label-sm sm:text-label-md text-light-on-surface whitespace-nowrap">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Optional Showroom Jump Bar when a brand with a 3D Showroom is selected */}
        {activeTile?.showroomRoute && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-light-surface-container border border-light-outline-variant">
            <span className="font-body text-body-md text-light-on-surface">
              {activeBrand === 'All'
                ? 'Showing featured verified units · Explore all 16+ models in the 3D Showroom Hub'
                : `Showing all verified ${activeTile.label} stock in Jagdalpur`}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(activeTile.showroomRoute!)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer whitespace-nowrap"
            >
              <span>
                {activeBrand === 'All'
                  ? 'Open 3D Store Hub'
                  : `Open ${activeTile.label} 3D Showroom`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredPhones.length === 0 ? (
          <div className="rounded-2xl bg-light-surface-container border border-light-outline-variant p-8 text-center flex flex-col items-center gap-3">
            <p className="font-title text-title-lg text-light-on-surface">
              No matching phones found
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Try clearing your search or message our Gol Bazar desk to request a specific model.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveBrand('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {filteredPhones.map((phone) => (
              <article
                key={phone.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-2.5 sm:gap-4 h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-label text-[10px] sm:text-label-sm px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-success-container text-on-success-container truncate">
                    {phone.grade} • {phone.batteryHealth}%
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPhone(phone)}
                    aria-label={`View ${phone.name}`}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-light-surface border border-light-outline-variant flex items-center justify-center cursor-pointer hover:bg-light-surface-container shrink-0"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPhone(phone)}
                  className="w-full h-32 sm:h-44 rounded-lg bg-light-surface p-2 sm:p-3 flex items-center justify-center cursor-pointer"
                >
                  <SafeImage
                    src={phone.image}
                    alt={phone.name}
                    fallbackLabel={phone.name}
                    className="w-full h-full object-contain"
                  />
                </button>

                <div>
                  <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface truncate">
                    {phone.name}
                  </h3>
                  <p className="font-body text-label-md sm:text-body-md text-light-on-surface-variant truncate">
                    {phone.storage} • {phone.color}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-1.5 pt-1">
                    <span className="font-headline text-title-lg sm:text-headline-md text-light-on-surface tabular-nums">
                      {formatINR(phone.price)}
                    </span>
                    <span className="font-body text-label-sm sm:text-body-md text-light-outline line-through tabular-nums">
                      {formatINR(phone.mrp)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectPhone(phone)}
                    className="py-2 sm:py-2.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm sm:text-label-md text-center cursor-pointer hover:bg-light-surface-container"
                  >
                    Order
                  </button>
                  <a
                    href={whatsappUrl(
                      `Hi Amacho Mobiles, is ${phone.name} at ${formatINR(phone.price)} available?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 sm:py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-sm sm:text-label-md text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 32-Point Quality Check Summary */}
      <section id="details" className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
              32-Point Quality Verification
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Every device is inspected in person before hitting our Jagdalpur shelf.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('trust')}
            className="font-label text-label-lg text-light-on-surface underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            Read Warranty & FAQ
          </button>
        </div>

        <div className="flex overflow-x-auto gap-3 pb-2 snap-x sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
          {QUALITY_CHECK_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="min-w-[250px] sm:min-w-0 snap-start bg-light-surface border border-light-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
            >
              <h3 className="font-title text-title-md text-light-on-surface">
                {cat.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Jagdalpur Store Location */}
      <section
        id="store-location"
        className="bg-light-surface-container rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="lg:col-span-7 flex flex-col gap-2">
          <div className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Gol Bazar, Jagdalpur</span>
          </div>
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface">
            Visit Amacho Mobiles Today
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {STORE_ADDRESS}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href="https://maps.google.com/?q=Jagdalpur+Gol+Bazar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
            >
              Get Directions
            </a>
            <button
              type="button"
              onClick={() => onNavigate('trust')}
              className="px-5 py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md cursor-pointer"
            >
              Book Store Visit
            </button>
            <a
              href={`tel:${STORE_PHONE}`}
              className="px-5 py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md"
            >
              Call Store
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <SafeImage
            src={IMAGES.storeJagdalpur}
            alt="Amacho Mobiles Store Jagdalpur"
            fallbackLabel="Amacho Mobiles — Gol Bazar, Jagdalpur"
            className="w-full h-56 object-cover rounded-xl"
          />
        </div>
      </section>
    </main>
  );
};
