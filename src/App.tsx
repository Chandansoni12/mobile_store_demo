import { useEffect, useState } from 'react';
import {
  AdminNotification,
  CustomerUser,
  Language,
  Lead,
  LeadStatus,
  NotificationType,
  PhoneModel,
  RouteId,
  StoreVisitBooking,
} from './types/store';
import {
  INITIAL_LEADS,
  INITIAL_PHONES,
  STORE_ADDRESS,
  STORE_PHONE,
  STORE_PHONE_DISPLAY,
} from './data/storeData';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { EditorialStoreView } from './components/EditorialStoreView';
import { ThreeDHubView } from './components/ThreeDHubView';
import { BrandShowroomView } from './components/BrandShowroomView';
import { SellExchangeView } from './components/SellExchangeView';
import { TrustVisitView } from './components/TrustVisitView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { PhoneDetailModal } from './components/PhoneDetailModal';
import { LeadModal } from './components/LeadModal';
import { CustomerLoginModal } from './components/CustomerLoginModal';

const STORAGE_KEYS = {
  phones: 'amacho_phones_v2',
  leads: 'amacho_leads_v1',
  bookings: 'amacho_bookings_v1',
  users: 'amacho_users_v1',
  currentUser: 'amacho_current_user_v1',
  notifications: 'amacho_notifications_v1',
};

function getRouteFromHash(): RouteId {
  const raw = window.location.hash.replace('#', '').toLowerCase();
  const valid: RouteId[] = [
    'home',
    'hub',
    'apple',
    'samsung',
    'oneplus',
    'pixel',
    'exchange',
    'trust',
    'admin',
  ];
  return valid.includes(raw as RouteId) ? (raw as RouteId) : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>(() => getRouteFromHash());
  const [language, setLanguage] = useState<Language>('en');
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [welcomeMode, setWelcomeMode] = useState(false);
  const [selectedPhone, setSelectedPhone] = useState<PhoneModel | null>(null);

  const [phones, setPhones] = useState<PhoneModel[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.phones);
      if (saved) return JSON.parse(saved) as PhoneModel[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_PHONES;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.leads);
      if (saved) return JSON.parse(saved) as Lead[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_LEADS;
  });

  const [bookings, setBookings] = useState<StoreVisitBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.bookings);
      if (saved) return JSON.parse(saved) as StoreVisitBooking[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [users, setUsers] = useState<CustomerUser[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.users);
      if (saved) return JSON.parse(saved) as CustomerUser[];
    } catch {
      // ignore
    }
    return [
      {
        id: 'user-demo-1',
        name: 'Rahul Dewangan',
        phone: '+91 98261 44120',
        city: 'Jagdalpur',
        loggedInAt: 'Today, 11:20 AM',
      },
    ];
  });

  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.currentUser);
      if (saved) return JSON.parse(saved) as CustomerUser;
    } catch {
      // ignore
    }
    return null;
  });

  const [notifications, setNotifications] = useState<AdminNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.notifications);
      if (saved) return JSON.parse(saved) as AdminNotification[];
    } catch {
      // ignore
    }
    return [
      {
        id: 'notif-1',
        type: 'login',
        title: 'New User Logged In',
        message: 'Rahul Dewangan signed in from Jagdalpur',
        customerName: 'Rahul Dewangan',
        customerPhone: '+91 98261 44120',
        createdAtLabel: '10 mins ago',
        read: false,
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.phones, JSON.stringify(phones));
    } catch {
      // ignore
    }
  }, [phones]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
    } catch {
      // ignore
    }
  }, [leads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.currentUser);
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (currentUser || activeRoute === 'admin') return;
    try {
      if (sessionStorage.getItem('amacho_welcome_seen_v1') === 'true') return;
    } catch {
      // ignore
    }
    const timer = window.setTimeout(() => {
      setWelcomeMode(true);
      setLoginModalOpen(true);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [currentUser, activeRoute]);

  const navigate = (route: RouteId) => {
    setActiveRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pushNotification = (payload: {
    type: NotificationType;
    title: string;
    message: string;
    customerName: string;
    customerPhone: string;
  }) => {
    const notif: AdminNotification = {
      id: `notif-${Date.now()}`,
      ...payload,
      createdAtLabel: 'Just now',
      read: false,
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const handleCustomerLogin = (payload: {
    name: string;
    phone: string;
  }) => {
    const loggedInUser: CustomerUser = {
      id: `user-${Date.now()}`,
      name: payload.name,
      phone: payload.phone,
      city: 'Jagdalpur',
      loggedInAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setCurrentUser(loggedInUser);
    setUsers((prev) => [
      loggedInUser,
      ...prev.filter((u) => u.phone !== payload.phone),
    ]);
    pushNotification({
      type: 'login',
      title: 'New Visitor Signed In',
      message: `${payload.name} entered their details on the website`,
      customerName: payload.name,
      customerPhone: payload.phone,
    });
  };

  const handleCustomerLogout = () => {
    setCurrentUser(null);
  };

  const handleMarkNotificationRead = (notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleAddLead = (payload: {
    customerName: string;
    phone: string;
    interestedModel: string;
    source: string;
  }) => {
    const nextLead: Lead = {
      id: `lead-${Date.now()}`,
      customerName: payload.customerName,
      phone: payload.phone,
      interestedModel: payload.interestedModel,
      source: payload.source,
      status: 'New',
      createdAtLabel: 'Just now',
    };
    setLeads((prev) => [nextLead, ...prev]);

    const notifType: NotificationType =
      payload.source === 'Direct Order'
        ? 'order'
        : payload.source === 'Exchange Form'
        ? 'exchange'
        : payload.source === 'Store Visit Form'
        ? 'visit'
        : 'lead';

    pushNotification({
      type: notifType,
      title:
        notifType === 'order'
          ? 'New Mobile Order / Hold'
          : notifType === 'exchange'
          ? 'New Exchange Valuation'
          : notifType === 'visit'
          ? 'New Store Visit Booked'
          : 'New Customer Inquiry',
      message: `${payload.customerName} — ${payload.interestedModel}`,
      customerName: payload.customerName,
      customerPhone: payload.phone,
    });
  };

  const handleBookVisit = (payload: {
    customerName: string;
    phone: string;
    date: string;
    timeSlot: string;
    modelInterest: string;
  }) => {
    const booking: StoreVisitBooking = {
      id: `visit-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [booking, ...prev]);
    handleAddLead({
      customerName: payload.customerName,
      phone: payload.phone,
      interestedModel: `${payload.modelInterest} (Visit ${payload.date})`,
      source: 'Store Visit Form',
    });
  };

  const handleUpdateLeadStatus = (leadId: string, status: LeadStatus) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status } : l))
    );
  };

  const handleUpdateLeadNotes = (leadId: string, notes: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, notes } : l))
    );
  };

  const handleDeleteLead = (leadId: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
  };

  const handleToggleStock = (phoneId: string) => {
    setPhones((prev) =>
      prev.map((p) => (p.id === phoneId ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleAddPhone = (phone: Omit<PhoneModel, 'id'>) => {
    const created: PhoneModel = {
      ...phone,
      id: `unit-${Date.now()}`,
    };
    setPhones((prev) => [created, ...prev]);
  };

  const handleUpdatePhone = (phoneId: string, updates: Partial<PhoneModel>) => {
    setPhones((prev) =>
      prev.map((p) => (p.id === phoneId ? { ...p, ...updates } : p))
    );
  };

  const handleDeletePhone = (phoneId: string) => {
    setPhones((prev) => prev.filter((p) => p.id !== phoneId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface font-body">
      {activeRoute !== 'admin' && (
        <Header
          activeRoute={activeRoute}
          onNavigate={navigate}
          language={language}
          onToggleLanguage={() =>
            setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))
          }
          onOpenLeadModal={() => setLeadModalOpen(true)}
          currentUser={currentUser}
          onOpenLoginModal={() => setLoginModalOpen(true)}
        />
      )}

      <div className="flex-1">
        {activeRoute === 'home' && (
          <EditorialStoreView
            phones={phones}
            language={language}
            onNavigate={navigate}
            onSelectPhone={setSelectedPhone}
          />
        )}

        {activeRoute === 'hub' && (
          <ThreeDHubView phones={phones} onNavigate={navigate} />
        )}

        {(activeRoute === 'apple' ||
          activeRoute === 'samsung' ||
          activeRoute === 'oneplus' ||
          activeRoute === 'pixel') && (
          <BrandShowroomView
            showroomId={activeRoute}
            phones={phones}
            onSelectPhone={setSelectedPhone}
          />
        )}

        {activeRoute === 'exchange' && (
          <SellExchangeView onSubmitExchangeLead={handleAddLead} />
        )}

        {activeRoute === 'trust' && (
          <TrustVisitView onBookVisit={handleBookVisit} />
        )}

        {activeRoute === 'admin' && (
          <AdminDashboardView
            leads={leads}
            phones={phones}
            bookings={bookings}
            users={users}
            notifications={notifications}
            onMarkNotificationRead={handleMarkNotificationRead}
            onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
            onClearNotifications={handleClearNotifications}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onUpdateLeadNotes={handleUpdateLeadNotes}
            onDeleteLead={handleDeleteLead}
            onAddLead={handleAddLead}
            onToggleStock={handleToggleStock}
            onAddPhone={handleAddPhone}
            onUpdatePhone={handleUpdatePhone}
            onDeletePhone={handleDeletePhone}
            onNavigate={navigate}
          />
        )}
      </div>

      {activeRoute !== 'admin' && (
        <footer className="border-t border-light-outline-variant bg-light-surface-container-low pb-24 lg:pb-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-headline text-title-lg text-light-on-surface">
                AMACHO MOBILES JAGDALPUR
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                {STORE_ADDRESS}
              </p>
              <a
                href={`tel:${STORE_PHONE}`}
                className="inline-block font-label text-label-md text-light-on-surface mt-1 hover:underline"
              >
                {STORE_PHONE_DISPLAY}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-label text-label-md text-light-on-surface-variant">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-light-on-surface cursor-pointer"
              >
                Editorial Store
              </button>
              <button
                type="button"
                onClick={() => navigate('hub')}
                className="hover:text-light-on-surface cursor-pointer"
              >
                3D Showrooms
              </button>
              <button
                type="button"
                onClick={() => navigate('exchange')}
                className="hover:text-light-on-surface cursor-pointer"
              >
                Sell / Exchange
              </button>
              <button
                type="button"
                onClick={() => navigate('trust')}
                className="hover:text-light-on-surface cursor-pointer"
              >
                Trust &amp; Visit
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="hover:text-light-on-surface cursor-pointer"
              >
                Owner Admin
              </button>
            </div>
          </div>
        </footer>
      )}

      <MobileBottomNav
        activeRoute={activeRoute}
        onNavigate={navigate}
        currentUser={currentUser}
        onOpenLoginModal={() => setLoginModalOpen(true)}
      />

      <CustomerLoginModal
        open={loginModalOpen}
        welcomeMode={welcomeMode}
        currentUser={currentUser}
        onClose={() => {
          setLoginModalOpen(false);
          setWelcomeMode(false);
          try {
            sessionStorage.setItem('amacho_welcome_seen_v1', 'true');
          } catch {
            // ignore
          }
        }}
        onLogin={handleCustomerLogin}
        onLogout={handleCustomerLogout}
      />

      <LeadModal
        open={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        onSubmitLead={handleAddLead}
      />

      <PhoneDetailModal
        phone={selectedPhone}
        onClose={() => setSelectedPhone(null)}
        onReserveLead={handleAddLead}
        onBookVisit={() => {
          setSelectedPhone(null);
          navigate('trust');
        }}
      />
    </div>
  );
}
