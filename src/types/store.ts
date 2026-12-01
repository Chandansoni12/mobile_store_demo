export type BrandName = 'Apple' | 'Samsung' | 'OnePlus' | 'Google' | 'Xiaomi';

export type RouteId =
  | 'home'
  | 'hub'
  | 'apple'
  | 'samsung'
  | 'oneplus'
  | 'pixel'
  | 'exchange'
  | 'trust'
  | 'admin';

export type Language = 'en' | 'hi';

export type LeadStatus = 'New' | 'Contacted' | 'Visited' | 'Sold';

export interface PhoneModel {
  id: string;
  brand: BrandName;
  name: string;
  storage: string;
  ramOrBatteryLabel: string;
  color: string;
  tagline: string;
  grade: string;
  badgeText: string;
  badgeTone: 'success' | 'warning' | 'neutral';
  batteryHealth: number;
  price: number;
  mrp: number;
  image: string;
  featuredOnHome?: boolean;
  inStock: boolean;
  stockCount: number;
  imeiVerified: boolean;
  boxIncluded: boolean;
  warrantyMonths: number;
  highlights: string[];
}

export interface Lead {
  id: string;
  customerName: string;
  phone: string;
  interestedModel: string;
  source: string;
  status: LeadStatus;
  createdAtLabel: string;
  notes?: string;
}

export interface StoreVisitBooking {
  id: string;
  customerName: string;
  phone: string;
  date: string;
  timeSlot: string;
  modelInterest: string;
  createdAt: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  city: string;
  loggedInAt: string;
}

export type NotificationType = 'login' | 'order' | 'lead' | 'visit' | 'exchange';

export interface AdminNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  customerName: string;
  customerPhone: string;
  createdAtLabel: string;
  read: boolean;
}

export interface BrandShowroomMeta {
  id: 'apple' | 'samsung' | 'oneplus' | 'pixel';
  brand: BrandName;
  displayName: string;
  shortName: string;
  pillBadge: string;
  secondaryBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaLabel: string;
  whatsappDeskLabel: string;
  dealBannerText: string;
  stageImage: string;
  stageTopTag: string;
  stageBottomTag: string;
  stageBottomTone: 'success' | 'warning';
  catalogTitle: string;
  startingPrice: number;
  hubTitle: string;
  hubDescription: string;
  hubBadge: string;
  hubBadgeTone: 'warning' | 'success' | 'neutral';
  hubCta: string;
}
