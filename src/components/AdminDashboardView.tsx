import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  Copy,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Store,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  AdminNotification,
  BrandName,
  CustomerUser,
  Lead,
  LeadStatus,
  PhoneModel,
  RouteId,
  StoreVisitBooking,
} from '../types/store';
import { formatINR, IMAGES, whatsappUrl } from '../data/storeData';
import { SafeImage } from './SafeImage';

const ADMIN_SESSION_KEY = 'amacho_admin_auth_v1';
const ADMIN_PASS_STORAGE_KEY = 'amacho_admin_pass_v1';
const DEFAULT_ADMIN_PASSWORD = '82530';

function getOwnerPassword(): string {
  try {
    return localStorage.getItem(ADMIN_PASS_STORAGE_KEY) || DEFAULT_ADMIN_PASSWORD;
  } catch {
    return DEFAULT_ADMIN_PASSWORD;
  }
}

interface AdminDashboardViewProps {
  leads: Lead[];
  phones: PhoneModel[];
  bookings: StoreVisitBooking[];
  users: CustomerUser[];
  notifications: AdminNotification[];
  onMarkNotificationRead: (notifId: string) => void;
  onMarkAllNotificationsRead: () => void;
  onClearNotifications: () => void;
  onUpdateLeadStatus: (leadId: string, status: LeadStatus) => void;
  onUpdateLeadNotes: (leadId: string, notes: string) => void;
  onDeleteLead: (leadId: string) => void;
  onAddLead: (payload: {
    customerName: string;
    phone: string;
    interestedModel: string;
    source: string;
  }) => void;
  onToggleStock: (phoneId: string) => void;
  onAddPhone: (phone: Omit<PhoneModel, 'id'>) => void;
  onUpdatePhone: (phoneId: string, updates: Partial<PhoneModel>) => void;
  onDeletePhone: (phoneId: string) => void;
  onNavigate: (route: RouteId) => void;
}

type WhatsAppTemplateId = 'followup' | 'order_ready' | 'offer' | 'exchange';

const WHATSAPP_TEMPLATES: Record<
  WhatsAppTemplateId,
  { label: string; build: (name: string, model: string) => string }
> = {
  followup: {
    label: 'Friendly Follow-Up',
    build: (name, model) =>
      `Hi ${name}, thanks for contacting Amacho Mobiles Jagdalpur regarding ${model}. It is 32-point checked & ready at Gol Bazar. Would you like to visit today?`,
  },
  order_ready: {
    label: 'Order / Unit Reserved',
    build: (name, model) =>
      `Hi ${name}, your ${model} reservation at Amacho Mobiles Jagdalpur is confirmed! Visit our Gol Bazar showroom (10:30 AM – 9:00 PM) or reply here for home delivery.`,
  },
  offer: {
    label: '₹1,000 Today-Only Deal',
    build: (name, model) =>
      `Hi ${name}, special today-only offer from Amacho Mobiles Jagdalpur: get ₹1,000 extra off + free tempered glass on ${model}. Reply YES to lock this price!`,
  },
  exchange: {
    label: 'Exchange Upgrade Bonus',
    build: (name, model) =>
      `Hi ${name}, bring your old phone to Amacho Mobiles Gol Bazar for an instant ₹1,500 exchange bonus toward ${model}.`,
  },
};

const BRAND_IMAGE_PRESETS: Array<{ label: string; brand: BrandName; url: string }> = [
  { label: 'iPhone 15 Pro', brand: 'Apple', url: IMAGES.iphone15Pro },
  { label: 'iPhone 14 Pro', brand: 'Apple', url: IMAGES.iphone14Pro },
  { label: 'iPhone 14 Pro Purple', brand: 'Apple', url: IMAGES.iphone14ProPurple },
  { label: 'Galaxy S24 Ultra', brand: 'Samsung', url: IMAGES.galaxyS24Ultra },
  { label: 'Galaxy S23 Ultra', brand: 'Samsung', url: IMAGES.samsungS23Ultra },
  { label: 'Galaxy Z Fold', brand: 'Samsung', url: IMAGES.galaxyZFold6 },
  { label: 'OnePlus Open / Flagship', brand: 'OnePlus', url: IMAGES.oneplus11 },
  { label: 'OnePlus Nord', brand: 'OnePlus', url: IMAGES.oneplusNord },
  { label: 'Pixel 8 Pro', brand: 'Google', url: IMAGES.pixel8Pro },
  { label: 'Pixel 7 Pro', brand: 'Google', url: IMAGES.pixel7Pro },
  { label: 'Xiaomi 13 Ultra', brand: 'Xiaomi', url: IMAGES.xiaomi13Pro },
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  leads,
  phones,
  bookings,
  users,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onClearNotifications,
  onUpdateLeadStatus,
  onUpdateLeadNotes,
  onDeleteLead,
  onAddLead,
  onToggleStock,
  onAddPhone,
  onUpdatePhone,
  onDeletePhone,
  onNavigate,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<
    'notifications' | 'leads' | 'users' | 'inventory' | 'visits'
  >('leads');
  const unreadCount = notifications.filter((n) => !n.read).length;
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [leadSearch, setLeadSearch] = useState('');
  const [waTemplate, setWaTemplate] = useState<WhatsAppTemplateId>('followup');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  // Walk-in customer quick add
  const [showWalkInForm, setShowWalkInForm] = useState(false);
  const [walkInName, setWalkInName] = useState('');
  const [walkInPhone, setWalkInPhone] = useState('');
  const [walkInModel, setWalkInModel] = useState('');

  // Inventory Add / Edit state
  const [showPhoneForm, setShowPhoneForm] = useState(false);
  const [editingPhoneId, setEditingPhoneId] = useState<string | null>(null);
  const [confirmDeletePhoneId, setConfirmDeletePhoneId] = useState<string | null>(null);
  const [inventorySearch, setInventorySearch] = useState('');

  const [formBrand, setFormBrand] = useState<BrandName>('Apple');
  const [formName, setFormName] = useState('');
  const [formStorage, setFormStorage] = useState('128GB');
  const [formColor, setFormColor] = useState('');
  const [formPrice, setFormPrice] = useState('45999');
  const [formMrp, setFormMrp] = useState('79900');
  const [formBattery, setFormBattery] = useState('94');
  const [formStockCount, setFormStockCount] = useState('1');
  const [formGrade, setFormGrade] = useState('Grade A+');
  const [formImage, setFormImage] = useState(IMAGES.iphone14Pro);
  const [formFeatured, setFormFeatured] = useState(true);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === getOwnerPassword()) {
      setIsAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // ignore
      }
    } else {
      setAuthError('Incorrect password. Only the store owner can access Admin.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
      const matchesQuery =
        !q ||
        lead.customerName.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.interestedModel.toLowerCase().includes(q) ||
        lead.source.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [leads, statusFilter, leadSearch]);

  const filteredPhones = useMemo(() => {
    const q = inventorySearch.trim().toLowerCase();
    return phones.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.storage.toLowerCase().includes(q)
      );
    });
  }, [phones, inventorySearch]);

  const activeStockPhones = phones.filter((p) => p.inStock);
  const activeStockCount = activeStockPhones.length;
  const totalStockValue = activeStockPhones.reduce(
    (sum, p) => sum + p.price * Math.max(1, p.stockCount),
    0
  );
  const soldCount = leads.filter((l) => l.status === 'Sold').length;
  const newLeadCount = leads.filter((l) => l.status === 'New').length;
  const visitsCount = bookings.length;

  const copyPhoneNumber = (id: string, phone: string) => {
    navigator.clipboard?.writeText(phone).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const exportCSV = () => {
    const headers = [
      'Customer Name',
      'Phone Number',
      'Interested Model',
      'Source',
      'Status',
      'Notes',
      'Created',
    ];
    const rows = leads.map((l) => [
      `"${l.customerName.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.interestedModel.replace(/"/g, '""')}"`,
      `"${l.source}"`,
      `"${l.status}"`,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
      `"${l.createdAtLabel}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'amacho-mobiles-jagdalpur-customers.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const openAddPhoneForm = () => {
    setEditingPhoneId(null);
    setFormBrand('Apple');
    setFormName('');
    setFormStorage('128GB');
    setFormColor('');
    setFormPrice('45999');
    setFormMrp('79900');
    setFormBattery('94');
    setFormStockCount('1');
    setFormGrade('Grade A+');
    setFormImage(IMAGES.iphone14Pro);
    setFormFeatured(true);
    setShowPhoneForm(true);
  };

  const openEditPhoneForm = (phone: PhoneModel) => {
    setEditingPhoneId(phone.id);
    setFormBrand(phone.brand);
    setFormName(phone.name);
    setFormStorage(phone.storage);
    setFormColor(phone.color);
    setFormPrice(String(phone.price));
    setFormMrp(String(phone.mrp));
    setFormBattery(String(phone.batteryHealth));
    setFormStockCount(String(phone.stockCount));
    setFormGrade(phone.grade);
    setFormImage(phone.image);
    setFormFeatured(Boolean(phone.featuredOnHome));
    setShowPhoneForm(true);
  };

  const handlePhoneFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const priceNum = Number(formPrice) || 39999;
    const mrpNum = Number(formMrp) || Math.round(priceNum * 1.45);
    const batNum = Number(formBattery) || 92;
    const stockNum = Math.max(1, Number(formStockCount) || 1);
    const colorText = formColor.trim() || 'Graphite';

    if (editingPhoneId) {
      onUpdatePhone(editingPhoneId, {
        brand: formBrand,
        name: formName.trim(),
        storage: formStorage.trim() || '128GB',
        ramOrBatteryLabel: `${formStorage.trim() || '128GB'} • ${batNum}% Bat`,
        color: colorText,
        tagline: `${colorText} • Verified 5G`,
        grade: formGrade,
        badgeText: stockNum <= 2 ? `${stockNum} Left` : formGrade,
        badgeTone: stockNum <= 2 ? 'warning' : 'success',
        batteryHealth: batNum,
        price: priceNum,
        mrp: mrpNum,
        stockCount: stockNum,
        image: formImage.trim() || IMAGES.iphone14Pro,
        featuredOnHome: formFeatured,
      });
    } else {
      onAddPhone({
        brand: formBrand,
        name: formName.trim(),
        storage: formStorage.trim() || '128GB',
        ramOrBatteryLabel: `${formStorage.trim() || '128GB'} • ${batNum}% Bat`,
        color: colorText,
        tagline: `${colorText} • Verified 5G`,
        grade: formGrade,
        badgeText: stockNum <= 2 ? `${stockNum} Left` : formGrade,
        badgeTone: stockNum <= 2 ? 'warning' : 'success',
        batteryHealth: batNum,
        price: priceNum,
        mrp: mrpNum,
        image: formImage.trim() || IMAGES.iphone14Pro,
        featuredOnHome: formFeatured,
        inStock: true,
        stockCount: stockNum,
        imeiVerified: true,
        boxIncluded: true,
        warrantyMonths: 6,
        highlights: [
          '32-Point Jagdalpur Lab Checked',
          'GST Invoice + 6-Month Store Warranty',
          'Zero repair history verified',
        ],
      });
    }
    setShowPhoneForm(false);
    setEditingPhoneId(null);
  };

  const handleWalkInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInName.trim() || !walkInPhone.trim()) return;
    onAddLead({
      customerName: walkInName.trim(),
      phone: walkInPhone.trim(),
      interestedModel: walkInModel.trim() || 'Store Walk-In Inquiry',
      source: 'Owner Added',
    });
    setWalkInName('');
    setWalkInPhone('');
    setWalkInModel('');
    setShowWalkInForm(false);
  };

  const statusBadgeClass = (status: LeadStatus) => {
    if (status === 'New') return 'bg-warning-container text-on-warning-container';
    if (status === 'Sold') return 'bg-success-container text-on-success-container';
    return 'bg-light-surface-container text-light-on-surface';
  };

  // Password Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-light-surface-container flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-light-surface border border-light-outline-variant rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col gap-6">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-14 h-14 rounded-2xl bg-light-primary text-light-on-primary flex items-center justify-center shadow-md">
              <Lock className="w-7 h-7" aria-hidden="true" />
            </div>
            <h1 className="font-headline text-headline-md text-light-on-surface mt-2">
              AMACHO OWNER ADMIN
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Enter the admin password to manage mobile inventory, view customer numbers, and grow sales.
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Admin Password
              </span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin password"
                  className="w-full pl-3.5 pr-11 py-3 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {authError && (
              <div className="px-3.5 py-2.5 rounded-xl bg-light-error-container text-light-on-error-container font-label text-label-md">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer hover:bg-light-primary-container transition-colors"
            >
              Unlock Admin Dashboard
            </button>

            <a
              href={whatsappUrl(
                `Amacho Mobiles Owner Admin Password: ${getOwnerPassword()}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md text-center inline-flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Password to Owner WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full py-2.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md cursor-pointer hover:bg-light-surface-container"
            >
              Back to Live Store
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-120px)] flex flex-col">
      {/* Admin Sub-Header */}
      <div className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Store className="w-6 h-6" aria-hidden="true" />
            <div>
              <span className="font-headline text-title-lg block leading-tight">
                AMACHO MOBILES — OWNER ADMIN
              </span>
              <span className="font-label text-label-sm text-light-surface-dim">
                Gol Bazar, Jagdalpur • CRM &amp; Stock Control
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface/15 text-light-on-primary font-label text-label-md cursor-pointer hover:bg-light-surface/25"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              <span>Alerts</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-[11px] leading-none tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={exportCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface text-light-on-surface font-label text-label-md cursor-pointer hover:bg-light-surface-container"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 rounded-full border border-light-outline text-light-on-primary font-label text-label-md cursor-pointer hover:bg-light-on-primary/10"
            >
              View Live Store
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md cursor-pointer hover:bg-light-secondary"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl w-full mx-auto px-4 lg:px-6 py-8 flex flex-col gap-8 pb-20">
        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-light-surface-container rounded-2xl p-5 border border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface-variant block">
              New Leads &amp; Orders
            </span>
            <span className="font-headline text-headline-lg sm:text-display-lg text-light-on-surface tabular-nums">
              {newLeadCount}
            </span>
            <span className="font-label text-label-sm text-success block mt-1">
              {leads.length} total customer contacts
            </span>
          </div>
          <div className="bg-light-surface-container rounded-2xl p-5 border border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface-variant block">
              Active Stock Value
            </span>
            <span className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface tabular-nums mt-1 block">
              {formatINR(totalStockValue)}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant block mt-1">
              {activeStockCount} models in stock
            </span>
          </div>
          <div className="bg-success-container text-on-success-container rounded-2xl p-5">
            <span className="font-label text-label-md block">Closed Sales</span>
            <span className="font-headline text-headline-lg sm:text-display-lg tabular-nums">
              {soldCount}
            </span>
            <span className="font-label text-label-sm block mt-1">
              Ready for follow-up &amp; referrals
            </span>
          </div>
          <div className="bg-warning-container text-on-warning-container rounded-2xl p-5">
            <span className="font-label text-label-md block">Store Visits Booked</span>
            <span className="font-headline text-headline-lg sm:text-display-lg tabular-nums">
              {visitsCount}
            </span>
            <span className="font-label text-label-sm block mt-1">
              Gol Bazar Showroom
            </span>
          </div>
        </section>

        {/* Section Switcher */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 bg-light-surface-container rounded-xl border border-light-outline-variant overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'notifications'
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Notifications</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-warning-container text-on-warning-container text-[11px] leading-none tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`px-3.5 py-2 rounded-lg font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'leads'
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Customers &amp; Orders ({leads.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Logged-In Users ({users.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inventory')}
              className={`px-3.5 py-2 rounded-lg font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'inventory'
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Mobile Inventory ({phones.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('visits')}
              className={`px-3.5 py-2 rounded-lg font-label text-label-md cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === 'visits'
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Store Visits ({bookings.length})
            </button>
          </div>

          {activeTab === 'leads' && (
            <button
              type="button"
              onClick={() => setShowWalkInForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Add Customer</span>
            </button>
          )}

          {activeTab === 'inventory' && (
            <button
              type="button"
              onClick={openAddPhoneForm}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Mobile</span>
            </button>
          )}
        </div>

        {/* TAB 1: CUSTOMERS & ORDERS */}
        {activeTab === 'leads' && (
          <section className="bg-light-surface border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
            {showWalkInForm && (
              <form
                onSubmit={handleWalkInSubmit}
                className="bg-light-surface-container rounded-2xl border border-light-outline-variant p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Customer Name</span>
                  <input
                    type="text"
                    required
                    value={walkInName}
                    onChange={(e) => setWalkInName(e.target.value)}
                    placeholder="e.g. Suresh Patel"
                    className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Mobile Number</span>
                  <input
                    type="tel"
                    required
                    value={walkInPhone}
                    onChange={(e) => setWalkInPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Interested Model / Order</span>
                  <input
                    type="text"
                    value={walkInModel}
                    onChange={(e) => setWalkInModel(e.target.value)}
                    placeholder="e.g. iPhone 14 Pro"
                    className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                  />
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                  >
                    Save Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWalkInForm(false)}
                    className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface cursor-pointer"
                    aria-label="Cancel add customer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Search, Filter & WhatsApp Template */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[220px] max-w-sm">
                  <Search
                    className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    placeholder="Search name, mobile, or model..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-light-outline-variant bg-light-surface text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {(['All', 'New', 'Contacted', 'Visited', 'Sold'] as const).map(
                    (status) => {
                      const active = statusFilter === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setStatusFilter(status)}
                          className={`px-3.5 py-1.5 rounded-full font-label text-label-md shrink-0 cursor-pointer transition-colors ${
                            active
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                          }`}
                        >
                          {status}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 shrink-0">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  WhatsApp Template:
                </span>
                <select
                  value={waTemplate}
                  onChange={(e) => setWaTemplate(e.target.value as WhatsAppTemplateId)}
                  className="px-3 py-1.5 rounded-lg border border-light-outline-variant bg-light-surface font-label text-label-md"
                >
                  {Object.entries(WHATSAPP_TEMPLATES).map(([id, tpl]) => (
                    <option key={id} value={id}>
                      {tpl.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant text-label-md text-light-on-surface-variant">
                    <th className="py-3 px-2">Customer</th>
                    <th className="py-3 px-2">Mobile Number</th>
                    <th className="py-3 px-2">Model / Order</th>
                    <th className="py-3 px-2">Source &amp; Notes</th>
                    <th className="py-3 px-2">Status</th>
                    <th className="py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-body-md">
                  {filteredLeads.map((lead) => {
                    const waText = WHATSAPP_TEMPLATES[waTemplate].build(
                      lead.customerName,
                      lead.interestedModel
                    );
                    return (
                      <tr key={lead.id} className="align-top">
                        <td className="py-3 px-2 font-title">{lead.customerName}</td>
                        <td className="py-3 px-2 tabular-nums">
                          <div className="flex items-center gap-1.5">
                            <span>{lead.phone}</span>
                            <button
                              type="button"
                              onClick={() => copyPhoneNumber(lead.id, lead.phone)}
                              title="Copy phone number"
                              className="p-1 rounded-md text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
                            >
                              {copiedId === lead.id ? (
                                <Check className="w-3.5 h-3.5 text-success" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="py-3 px-2">{lead.interestedModel}</td>
                        <td className="py-3 px-2">
                          <span className="text-light-on-surface-variant block text-label-md">
                            {lead.source} · {lead.createdAtLabel}
                          </span>
                          {editingNoteId === lead.id ? (
                            <div className="flex items-center gap-1 mt-1">
                              <input
                                type="text"
                                value={noteDraft}
                                onChange={(e) => setNoteDraft(e.target.value)}
                                placeholder="Add follow-up note..."
                                className="px-2 py-1 text-label-md rounded border border-light-outline-variant bg-light-surface w-44"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateLeadNotes(lead.id, noteDraft);
                                  setEditingNoteId(null);
                                }}
                                className="px-2 py-1 rounded bg-light-primary text-light-on-primary text-label-sm cursor-pointer"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(lead.id);
                                setNoteDraft(lead.notes || '');
                              }}
                              className="text-label-sm text-light-outline hover:text-light-on-surface mt-0.5 cursor-pointer"
                            >
                              {lead.notes ? `Note: ${lead.notes}` : '+ Add note'}
                            </button>
                          )}
                        </td>
                        <td className="py-3 px-2">
                          <select
                            aria-label={`Status for ${lead.customerName}`}
                            value={lead.status}
                            onChange={(e) =>
                              onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                            }
                            className={`px-2.5 py-1 rounded-full font-label text-label-sm border-0 cursor-pointer ${statusBadgeClass(
                              lead.status
                            )}`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Visited">Visited</option>
                            <option value="Sold">Sold</option>
                          </select>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-1.5">
                            <a
                              href={whatsappUrl(waText, lead.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-sm"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                            <a
                              href={`tel:${lead.phone.replace(/\s+/g, '')}`}
                              title="Call customer"
                              className="p-1.5 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
                            >
                              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              onClick={() => onDeleteLead(lead.id)}
                              title="Remove customer entry"
                              className="p-1.5 rounded-full text-light-error hover:bg-light-error-container cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-8 text-center text-light-on-surface-variant"
                      >
                        No customer interactions match your filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Lead Cards */}
            <div className="md:hidden flex flex-col gap-3">
              {filteredLeads.map((lead) => {
                const waText = WHATSAPP_TEMPLATES[waTemplate].build(
                  lead.customerName,
                  lead.interestedModel
                );
                return (
                  <article
                    key={lead.id}
                    className="bg-light-surface border border-light-outline-variant rounded-xl p-4 flex flex-col gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {lead.customerName}
                        </h3>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {lead.interestedModel}
                        </span>
                      </div>
                      <select
                        aria-label={`Status for ${lead.customerName}`}
                        value={lead.status}
                        onChange={(e) =>
                          onUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                        }
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm border-0 ${statusBadgeClass(
                          lead.status
                        )}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Visited">Visited</option>
                        <option value="Sold">Sold</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between text-label-md text-light-on-surface-variant tabular-nums">
                      <span>{lead.phone}</span>
                      <span>
                        {lead.source} · {lead.createdAtLabel}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <a
                        href={whatsappUrl(waText, lead.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md text-center"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={`tel:${lead.phone.replace(/\s+/g, '')}`}
                        className="py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md text-center"
                      >
                        Call
                      </a>
                      <button
                        type="button"
                        onClick={() => onDeleteLead(lead.id)}
                        className="py-2 rounded-full border border-light-outline-variant text-light-error font-label text-label-md text-center cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: INVENTORY STOCK (ADD, EDIT, REMOVE) */}
        {activeTab === 'inventory' && (
          <section className="flex flex-col gap-4">
            {showPhoneForm && (
              <form
                onSubmit={handlePhoneFormSubmit}
                className="bg-light-surface-container rounded-2xl border border-light-outline-variant p-5 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {editingPhoneId ? 'Edit Mobile Details' : 'Add New Certified Mobile'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPhoneForm(false);
                      setEditingPhoneId(null);
                    }}
                    className="p-1.5 rounded-full hover:bg-light-surface-container-high cursor-pointer"
                    aria-label="Close mobile form"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Brand</span>
                    <select
                      value={formBrand}
                      onChange={(e) => setFormBrand(e.target.value as BrandName)}
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    >
                      <option value="Apple">Apple</option>
                      <option value="Samsung">Samsung</option>
                      <option value="OnePlus">OnePlus</option>
                      <option value="Google">Google</option>
                      <option value="Xiaomi">Xiaomi</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Model Name</span>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. iPhone 15 Pro"
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Storage</span>
                    <input
                      type="text"
                      value={formStorage}
                      onChange={(e) => setFormStorage(e.target.value)}
                      placeholder="128GB / 256GB"
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Color</span>
                    <input
                      type="text"
                      value={formColor}
                      onChange={(e) => setFormColor(e.target.value)}
                      placeholder="Natural Titanium"
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Selling Price (₹)</span>
                    <input
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md tabular-nums"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">MRP (₹)</span>
                    <input
                      type="number"
                      value={formMrp}
                      onChange={(e) => setFormMrp(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md tabular-nums"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Battery Health (%)</span>
                    <input
                      type="number"
                      min={50}
                      max={100}
                      value={formBattery}
                      onChange={(e) => setFormBattery(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md tabular-nums"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm">Stock Qty &amp; Grade</span>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={1}
                        value={formStockCount}
                        onChange={(e) => setFormStockCount(e.target.value)}
                        className="w-20 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md tabular-nums"
                      />
                      <select
                        value={formGrade}
                        onChange={(e) => setFormGrade(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                      >
                        <option value="Grade A+">Grade A+</option>
                        <option value="Grade A">Grade A</option>
                      </select>
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <label className="lg:col-span-5 flex flex-col gap-1">
                    <span className="font-label text-label-sm">
                      Pick Realistic Phone Photo Preset
                    </span>
                    <select
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    >
                      {BRAND_IMAGE_PRESETS.map((preset) => (
                        <option key={preset.label} value={preset.url}>
                          {preset.brand} — {preset.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="lg:col-span-5 flex flex-col gap-1">
                    <span className="font-label text-label-sm">Or Custom Photo URL</span>
                    <input
                      type="url"
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="https://..."
                      className="px-3 py-2 rounded-lg border border-light-outline-variant bg-light-surface text-body-md"
                    />
                  </label>
                  <div className="lg:col-span-2 flex items-center gap-3 pt-4 lg:pt-0">
                    <SafeImage
                      src={formImage}
                      alt="Preview"
                      className="w-12 h-12 rounded-lg object-cover border border-light-outline-variant bg-light-surface"
                    />
                    <label className="flex items-center gap-2 font-label text-label-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formFeatured}
                        onChange={(e) => setFormFeatured(e.target.checked)}
                      />
                      <span>Feature on Home</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPhoneForm(false);
                      setEditingPhoneId(null);
                    }}
                    className="px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface font-label text-label-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                  >
                    {editingPhoneId ? 'Update Mobile' : 'Save to Store'}
                  </button>
                </div>
              </form>
            )}

            <div className="bg-light-surface border border-light-outline-variant rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  All Mobiles in Store
                </h2>
                <div className="relative w-full sm:w-72">
                  <Search
                    className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={inventorySearch}
                    onChange={(e) => setInventorySearch(e.target.value)}
                    placeholder="Search model, brand, color..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-light-outline-variant bg-light-surface text-body-md"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant text-label-md text-light-on-surface-variant">
                      <th className="py-3 px-2">Device</th>
                      <th className="py-3 px-2">Brand</th>
                      <th className="py-3 px-2">Specs</th>
                      <th className="py-3 px-2">Price / MRP</th>
                      <th className="py-3 px-2">Battery</th>
                      <th className="py-3 px-2">Availability</th>
                      <th className="py-3 px-2">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant text-body-md">
                    {filteredPhones.map((phone) => (
                      <tr key={phone.id}>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-3">
                            <SafeImage
                              src={phone.image}
                              alt={phone.name}
                              className="w-10 h-10 rounded-lg object-cover bg-light-surface-container shrink-0"
                            />
                            <div>
                              <span className="font-title block">{phone.name}</span>
                              <span className="font-label text-label-sm text-light-on-surface-variant">
                                {phone.stockCount} unit(s) · {phone.grade}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-2">{phone.brand}</td>
                        <td className="py-3 px-2 text-light-on-surface-variant">
                          {phone.storage} · {phone.color}
                        </td>
                        <td className="py-3 px-2 tabular-nums">
                          <span className="font-title block">{formatINR(phone.price)}</span>
                          <span className="font-label text-label-sm text-light-outline line-through">
                            {formatINR(phone.mrp)}
                          </span>
                        </td>
                        <td className="py-3 px-2 tabular-nums">{phone.batteryHealth}%</td>
                        <td className="py-3 px-2">
                          <button
                            type="button"
                            onClick={() => onToggleStock(phone.id)}
                            className={`px-3 py-1 rounded-full font-label text-label-sm cursor-pointer ${
                              phone.inStock
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-light-surface-container text-light-outline'
                            }`}
                          >
                            {phone.inStock ? 'In Stock' : 'Marked Sold'}
                          </button>
                        </td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditPhoneForm(phone)}
                              title="Edit mobile details"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high font-label text-label-sm cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            {confirmDeletePhoneId === phone.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeletePhone(phone.id);
                                    setConfirmDeletePhoneId(null);
                                  }}
                                  className="px-2.5 py-1 rounded-full bg-light-error text-light-on-error font-label text-label-sm cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeletePhoneId(null)}
                                  className="px-2 py-1 rounded-full bg-light-surface-container font-label text-label-sm cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePhoneId(phone.id)}
                                title="Remove mobile"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 0: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <section className="bg-light-surface border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Live Store Notifications
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Instant alerts whenever a new user logs in, places an order, or books a visit.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllNotificationsRead}
                    className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                  >
                    Mark All Read
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearNotifications}
                    className="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-sm cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>

            {notifications.length === 0 ? (
              <div className="bg-light-surface-container rounded-xl p-8 text-center text-light-on-surface-variant">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-60" aria-hidden="true" />
                <p className="font-body text-body-md">
                  No notifications yet. New user logins and customer orders will appear here.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {notifications.map((n) => (
                  <article
                    key={n.id}
                    className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      n.read
                        ? 'bg-light-surface border-light-outline-variant'
                        : 'bg-warning-container/35 border-warning/40'
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        {!n.read && (
                          <span className="w-2 h-2 rounded-full bg-warning shrink-0" />
                        )}
                        <span className="font-title text-title-md text-light-on-surface">
                          {n.title}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          · {n.createdAtLabel}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {n.message} · <strong className="tabular-nums">{n.customerPhone}</strong>
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={whatsappUrl(
                          `Hi ${n.customerName}, welcome to Amacho Mobiles Jagdalpur! Let us know how we can help you today.`,
                          n.customerPhone
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${n.customerPhone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => onMarkNotificationRead(n.id)}
                          className="px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface font-label text-label-sm cursor-pointer"
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 0B: LOGGED-IN USERS */}
        {activeTab === 'users' && (
          <section className="bg-light-surface border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Logged-In Website Users ({users.length})
            </h2>
            {users.length === 0 ? (
              <div className="bg-light-surface-container rounded-xl p-8 text-center text-light-on-surface-variant">
                <Users className="w-8 h-8 mx-auto mb-2 opacity-60" aria-hidden="true" />
                <p className="font-body text-body-md">
                  No users have signed in yet. When a visitor logs in, their name and mobile number appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map((u) => (
                  <article
                    key={u.id}
                    className="bg-light-surface-container border border-light-outline-variant rounded-xl p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {u.name}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          {u.phone}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                        {u.city}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-light-outline">
                      Logged in: {u.loggedInAt}
                    </span>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <a
                        href={whatsappUrl(
                          `Hi ${u.name}, thanks for signing in at Amacho Mobiles Jagdalpur! Reply here for today's best mobile deals.`,
                          u.phone
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-1.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-sm text-center"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={`tel:${u.phone.replace(/\s+/g, '')}`}
                        className="py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm text-center"
                      >
                        Call User
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: STORE VISITS */}
        {activeTab === 'visits' && (
          <section className="bg-light-surface border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Scheduled Gol Bazar Store Visits
            </h2>
            {bookings.length === 0 ? (
              <div className="bg-light-surface-container rounded-xl p-8 text-center text-light-on-surface-variant">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-60" aria-hidden="true" />
                <p className="font-body text-body-md">
                  No new store visits booked yet. When customers book via the Trust &amp; Visit page, their name, mobile number, and slot appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookings.map((b) => (
                  <article
                    key={b.id}
                    className="bg-light-surface-container border border-light-outline-variant rounded-xl p-4 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface">
                          {b.customerName}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                          {b.phone}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm">
                        {b.date} · {b.timeSlot}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface">
                      Interested in: <strong>{b.modelInterest}</strong>
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={whatsappUrl(
                          `Hi ${b.customerName}, confirming your Amacho Mobiles Gol Bazar visit on ${b.date} (${b.timeSlot}) to inspect ${b.modelInterest}.`,
                          b.phone
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-sm"
                      >
                        Confirm on WhatsApp
                      </a>
                      <a
                        href={`tel:${b.phone.replace(/\s+/g, '')}`}
                        className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                      >
                        Call
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
