import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { Dining } from './components/Dining';
import { SpaWellness } from './components/SpaWellness';
import { SwimmingPool } from './components/SwimmingPool';
import { Experiences } from './components/Experiences';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Testimonials } from './components/Testimonials';
import { BookingCTA } from './components/BookingCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { PageLoader } from './components/PageLoader';
import { SmoothScroll } from './components/SmoothScroll';
import { Room } from './data/hotelData';

// Admin imports
import { AdminLogin } from './admin/AdminLogin';
import { AdminDashboard } from './admin/AdminDashboard';

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('sunflower_admin_auth') === 'true';
  });

  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedBookingRoomId, setSelectedBookingRoomId] = useState<string | undefined>(undefined);
  const [activeRoomDetail, setActiveRoomDetail] = useState<Room | null>(null);
  const [loaderFinished, setLoaderFinished] = useState<boolean>(false);

  // Sync route based on window location hash/pathname
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.includes('/admin') || hash.includes('#admin')) {
        setIsAdminRoute(true);
      } else {
        setIsAdminRoute(false);
      }
    };

    checkRoute();
    window.addEventListener('popstate', checkRoute);
    window.addEventListener('hashchange', checkRoute);
    return () => {
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('hashchange', checkRoute);
    };
  }, []);

  const handleOpenBooking = (roomId?: string) => {
    setSelectedBookingRoomId(roomId);
    setIsBookingOpen(true);
  };

  const handleSelectRoomDetail = (room: Room) => {
    setActiveRoomDetail(room);
  };

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('sunflower_admin_auth');
    setIsAdminAuthenticated(false);
  };

  const handleNavigateToPublic = () => {
    window.location.hash = '';
    setIsAdminRoute(false);
  };

  // If viewing the admin route
  if (isAdminRoute) {
    if (!isAdminAuthenticated) {
      return (
        <AdminLogin
          onLoginSuccess={handleAdminLogin}
          onBackToSite={handleNavigateToPublic}
        />
      );
    }
    return (
      <AdminDashboard
        onLogout={handleAdminLogout}
        onViewPublicSite={handleNavigateToPublic}
      />
    );
  }

  // Otherwise, render Public Website
  return (
    <SmoothScroll>
      {/* 1. CINEMATIC PAGE INTRO */}
      {!loaderFinished && <PageLoader onComplete={() => setLoaderFinished(true)} />}

      <div className="min-h-screen bg-ivory text-charcoal font-sans selection:bg-sand selection:text-charcoal-deep antialiased">
        {/* Top subtle admin access pill */}
        <div className="fixed bottom-4 right-4 z-40">
          <a
            href="#admin"
            className="px-3 py-1.5 bg-charcoal/85 text-sand hover:text-ivory border border-sand/40 text-[10px] uppercase tracking-luxury backdrop-blur-md transition-colors shadow-lg flex items-center gap-1.5"
          >
            <span>Staff / Admin</span>
          </a>
        </div>

        {/* 1. NAVBAR */}
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        <main>
          {/* 2. HERO SECTION */}
          <Hero onOpenBooking={() => handleOpenBooking()} />

          {/* 3. ABOUT THE HOTEL */}
          <About />

          {/* 4. ROOMS & SUITES */}
          <Rooms
            onSelectRoom={handleSelectRoomDetail}
            onBookRoom={(roomId) => handleOpenBooking(roomId)}
          />

          {/* 5. DINING EXPERIENCE & MENU */}
          <Dining onOpenBooking={() => handleOpenBooking()} />

          {/* 6. SPA & WELLNESS */}
          <SpaWellness />

          {/* 7. SWIMMING POOL */}
          <SwimmingPool />

          {/* 8. CURATED EXPERIENCES */}
          <Experiences />

          {/* 9. HOTEL GALLERY */}
          <Gallery />

          {/* 10. LOCATION */}
          <Location />

          {/* 11. GUEST TESTIMONIALS */}
          <Testimonials />

          {/* 12. BOOKING CTA */}
          <BookingCTA onOpenBooking={() => handleOpenBooking()} />
        </main>

        {/* 13. FOOTER */}
        <Footer />

        {/* INTERACTIVE MODALS */}
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialRoomId={selectedBookingRoomId}
        />

        <RoomDetailModal
          room={activeRoomDetail}
          onClose={() => setActiveRoomDetail(null)}
          onBookRoom={(roomId) => handleOpenBooking(roomId)}
        />
      </div>
    </SmoothScroll>
  );
}

export default App;
