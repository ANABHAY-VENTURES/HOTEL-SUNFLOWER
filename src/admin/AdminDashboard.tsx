import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  DoorOpen,
  Users,
  UserCheck,
  UtensilsCrossed,
  Sparkles,
  Image as ImageIcon,
  MessageSquare,
  Globe,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  DollarSign,
  Bed,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

import {
  AdminReservation,
  AdminRoom,
  AdminGuest,
  AdminStaff,
  AdminInquiry,
  AdminWebsiteContent,
  INITIAL_RESERVATIONS,
  INITIAL_ROOMS,
  INITIAL_GUESTS,
  INITIAL_STAFF,
  INITIAL_INQUIRIES,
  INITIAL_CONTENT
} from './data/adminData';
import { MENU_ITEMS, MenuItem } from '../data/experienceData';
import { GALLERY_ITEMS, GalleryItem } from '../data/hotelData';

interface AdminDashboardProps {
  onLogout: () => void;
  onViewPublicSite: () => void;
}

type TabType =
  | 'overview'
  | 'reservations'
  | 'rooms'
  | 'guests'
  | 'staff'
  | 'dining'
  | 'services'
  | 'gallery'
  | 'inquiries'
  | 'content'
  | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, onViewPublicSite }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>('Welcome to the SUNFLOWER Hotel Management Console.');

  // Persistent States in localStorage
  const [reservations, setReservations] = useState<AdminReservation[]>(() => {
    const saved = localStorage.getItem('sunflower_reservations');
    return saved ? JSON.parse(saved) : INITIAL_RESERVATIONS;
  });

  const [rooms, setRooms] = useState<AdminRoom[]>(() => {
    const saved = localStorage.getItem('sunflower_rooms');
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });

  const [guests] = useState<AdminGuest[]>(() => {
    const saved = localStorage.getItem('sunflower_guests');
    return saved ? JSON.parse(saved) : INITIAL_GUESTS;
  });

  const [staff, setStaff] = useState<AdminStaff[]>(() => {
    const saved = localStorage.getItem('sunflower_staff');
    return saved ? JSON.parse(saved) : INITIAL_STAFF;
  });

  const [inquiries, setInquiries] = useState<AdminInquiry[]>(() => {
    const saved = localStorage.getItem('sunflower_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  });

  const [content, setContent] = useState<AdminWebsiteContent>(() => {
    const saved = localStorage.getItem('sunflower_content');
    return saved ? JSON.parse(saved) : INITIAL_CONTENT;
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('sunflower_menu');
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  const [galleryList, setGalleryList] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('sunflower_gallery');
    return saved ? JSON.parse(saved) : GALLERY_ITEMS;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sunflower_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('sunflower_rooms', JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem('sunflower_guests', JSON.stringify(guests));
  }, [guests]);

  useEffect(() => {
    localStorage.setItem('sunflower_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('sunflower_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('sunflower_content', JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    localStorage.setItem('sunflower_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('sunflower_gallery', JSON.stringify(galleryList));
  }, [galleryList]);

  // Flash notification helper
  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  // Aggregated Metrics
  const totalRevenue = reservations.reduce((acc, r) => acc + (r.paymentStatus === 'Paid' ? r.totalAmount : 0), 0);
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const availableCount = rooms.filter(r => r.status === 'Available').length;
  const todayCheckIns = reservations.filter(r => r.status === 'Confirmed' || r.status === 'Checked In').length;
  const todayCheckOuts = reservations.filter(r => r.status === 'Checked Out').length;

  // Search & Filter States
  const [resSearch, setResSearch] = useState('');
  const [resStatusFilter, setResStatusFilter] = useState('All');

  // Modals / Form States
  const [isAddingReservation, setIsAddingReservation] = useState(false);

  // New Reservation Form Model
  const [newRes, setNewRes] = useState<Partial<AdminReservation>>({
    guestName: '',
    email: '',
    phone: '',
    roomType: 'Deluxe Room',
    roomNumber: 'DLX-101',
    checkIn: '2026-12-15',
    checkOut: '2026-12-18',
    guestsCount: 2,
    totalAmount: 1440,
    paymentStatus: 'Paid',
    status: 'Confirmed'
  });

  const handleCreateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const created: AdminReservation = {
      id: `res-${Date.now()}`,
      bookingCode: `SUN-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName: newRes.guestName || 'New Guest',
      email: newRes.email || '',
      phone: newRes.phone || '',
      roomType: newRes.roomType || 'Deluxe Room',
      roomNumber: newRes.roomNumber || 'DLX-101',
      checkIn: newRes.checkIn || '2026-12-15',
      checkOut: newRes.checkOut || '2026-12-18',
      guestsCount: Number(newRes.guestsCount) || 2,
      totalAmount: Number(newRes.totalAmount) || 1000,
      paymentStatus: (newRes.paymentStatus as any) || 'Paid',
      status: (newRes.status as any) || 'Confirmed',
      specialRequests: newRes.specialRequests || ''
    };
    setReservations([created, ...reservations]);
    setIsAddingReservation(false);
    triggerNotification(`Reservation for ${created.guestName} created successfully.`);
  };

  const handleDeleteReservation = (id: string) => {
    if (window.confirm('Are you sure you wish to cancel and delete this reservation record?')) {
      setReservations(reservations.filter(r => r.id !== id));
      triggerNotification('Reservation record removed.');
    }
  };

  // Nav Items Definition
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'reservations', label: 'Reservations', icon: CalendarCheck, count: reservations.length },
    { id: 'rooms', label: 'Suites & Rooms', icon: DoorOpen, count: rooms.length },
    { id: 'guests', label: 'Guest Directory', icon: Users, count: guests.length },
    { id: 'staff', label: 'Staff Atelier', icon: UserCheck, count: staff.length },
    { id: 'dining', label: 'Dining & Menu', icon: UtensilsCrossed, count: menuItems.length },
    { id: 'services', label: 'Spa & Wellness', icon: Sparkles },
    { id: 'gallery', label: 'Gallery Media', icon: ImageIcon, count: galleryList.length },
    { id: 'inquiries', label: 'Guest Inquiries', icon: MessageSquare, count: inquiries.filter(i => i.status === 'New').length },
    { id: 'content', label: 'Website Content', icon: Globe },
    { id: 'settings', label: 'Hotel Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-charcoal/70 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:static top-0 bottom-0 left-0 z-50 w-64 bg-charcoal text-ivory flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-sand/20 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Wordmark Header */}
          <div className="p-6 border-b border-sand/15 flex items-center justify-between">
            <div>
              <span className="font-serif tracking-[0.25em] text-xl uppercase text-ivory block font-light">
                SUNFLOWER
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-sand-light block">
                Atelier Administration
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-ivory/60 hover:text-ivory"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-180px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as TabType);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs uppercase tracking-wider rounded-xs transition-colors ${
                    isActive
                      ? 'bg-sand text-charcoal font-medium shadow-xs'
                      : 'text-ivory/70 hover:bg-white/5 hover:text-ivory'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={isActive ? 'text-charcoal' : 'text-sand'} />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-charcoal text-sand' : 'bg-white/10 text-ivory/60'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-sand/15 space-y-2">
          <button
            onClick={onViewPublicSite}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-sand hover:text-ivory transition-colors"
          >
            <ExternalLink size={14} />
            <span>View Public Website</span>
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-300 hover:text-red-100 hover:bg-red-950/30 transition-colors"
          >
            <LogOut size={14} />
            <span>Sign Out Console</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen bg-ivory">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-sand/40 px-6 sm:px-10 py-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-charcoal p-1.5 border border-sand/60 hover:bg-sand/20"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="font-serif text-2xl text-charcoal capitalize">
                {activeTab === 'content' ? 'Website CMS' : activeTab}
              </h1>
              <span className="text-[11px] text-charcoal/50 uppercase tracking-wider block">
                Riviera di Ponente • Live Operations
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-sand/20 border border-sand/40 text-xs text-charcoal/70">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>Simulated Prototype Mode</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-charcoal text-ivory flex items-center justify-center font-serif text-sm">
              AL
            </div>
          </div>
        </header>

        {/* Global Notification Banner */}
        {notification && (
          <div className="bg-sand/30 border-b border-sand/50 px-6 sm:px-10 py-2.5 flex items-center justify-between text-xs text-charcoal">
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-bronze" />
              <span>{notification}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-charcoal/60 hover:text-charcoal">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Active Tab View Body */}
        <div className="p-6 sm:p-10 flex-1">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Reservations</span>
                    <CalendarCheck size={16} className="text-bronze" />
                  </div>
                  <div className="font-serif text-3xl text-charcoal font-normal">{reservations.length}</div>
                  <span className="text-[10px] text-emerald-700 font-medium">+14% this month</span>
                </div>

                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Check-ins</span>
                    <Clock size={16} className="text-bronze" />
                  </div>
                  <div className="font-serif text-3xl text-charcoal font-normal">{todayCheckIns}</div>
                  <span className="text-[10px] text-charcoal/50">Expected today</span>
                </div>

                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Check-outs</span>
                    <LogOut size={16} className="text-bronze" />
                  </div>
                  <div className="font-serif text-3xl text-charcoal font-normal">{todayCheckOuts}</div>
                  <span className="text-[10px] text-charcoal/50">Departing today</span>
                </div>

                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Available</span>
                    <DoorOpen size={16} className="text-emerald-600" />
                  </div>
                  <div className="font-serif text-3xl text-charcoal font-normal">{availableCount}</div>
                  <span className="text-[10px] text-charcoal/50">Ready for check-in</span>
                </div>

                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Occupied</span>
                    <Bed size={16} className="text-bronze" />
                  </div>
                  <div className="font-serif text-3xl text-charcoal font-normal">{occupiedCount}</div>
                  <span className="text-[10px] text-charcoal/50">{Math.round((occupiedCount / rooms.length) * 100)}% Occupancy</span>
                </div>

                <div className="bg-white p-5 border border-sand/40 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-charcoal/50 mb-2">
                    <span className="uppercase tracking-wider">Demo Revenue</span>
                    <DollarSign size={16} className="text-emerald-600" />
                  </div>
                  <div className="font-serif text-2xl text-charcoal font-normal">€{totalRevenue.toLocaleString()}</div>
                  <span className="text-[10px] text-charcoal/50">Prototype value</span>
                </div>
              </div>

              {/* Charts & Analytics Visual Representation */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* 1. Monthly Revenue & Booking Trajectory Chart */}
                <div className="lg:col-span-8 bg-white p-6 sm:p-8 border border-sand/40 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-sand/30 pb-4">
                    <div>
                      <h3 className="font-serif text-xl text-charcoal">Reservation & Occupancy Trajectory</h3>
                      <p className="text-xs text-charcoal/50">Simulated monthly booking volume (Last 6 Months)</p>
                    </div>
                    <span className="text-xs uppercase tracking-luxury text-bronze font-medium">Autumn / Winter 2026</span>
                  </div>

                  {/* Chart Bars */}
                  <div className="h-48 flex items-end justify-between gap-4 pt-6 px-2">
                    {[
                      { month: 'Jul', height: '65%', val: '€58k', occ: '92%' },
                      { month: 'Aug', height: '90%', val: '€82k', occ: '98%' },
                      { month: 'Sep', height: '80%', val: '€71k', occ: '94%' },
                      { month: 'Oct', height: '55%', val: '€49k', occ: '78%' },
                      { month: 'Nov', height: '45%', val: '€38k', occ: '68%' },
                      { month: 'Dec', height: '75%', val: '€64k', occ: '85%' },
                    ].map((item) => (
                      <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
                        <span className="text-[10px] text-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.val}
                        </span>
                        <div className="w-full bg-sand/30 rounded-t-xs h-36 flex items-end p-1">
                          <div
                            style={{ height: item.height }}
                            className="w-full bg-charcoal group-hover:bg-bronze transition-colors duration-300"
                          />
                        </div>
                        <span className="text-xs text-charcoal/70 font-medium">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Room Occupancy Breakdown */}
                <div className="lg:col-span-4 bg-white p-6 sm:p-8 border border-sand/40 shadow-xs space-y-4">
                  <h3 className="font-serif text-xl text-charcoal border-b border-sand/30 pb-4">Estate Inventory</h3>
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-charcoal/70">Occupied Suites</span>
                        <span className="font-medium text-charcoal">{occupiedCount} Suites</span>
                      </div>
                      <div className="w-full bg-sand/30 h-2">
                        <div style={{ width: `${(occupiedCount / rooms.length) * 100}%` }} className="bg-charcoal h-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-charcoal/70">Available Ready</span>
                        <span className="font-medium text-charcoal">{availableCount} Suites</span>
                      </div>
                      <div className="w-full bg-sand/30 h-2">
                        <div style={{ width: `${(availableCount / rooms.length) * 100}%` }} className="bg-emerald-700 h-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-charcoal/70">Maintenance / Service</span>
                        <span className="font-medium text-charcoal">{rooms.filter(r => r.status === 'Maintenance').length} Suites</span>
                      </div>
                      <div className="w-full bg-sand/30 h-2">
                        <div style={{ width: `${(rooms.filter(r => r.status === 'Maintenance').length / rooms.length) * 100}%` }} className="bg-amber-600 h-full" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-sand/30 text-xs text-charcoal/60">
                    Average Daily Tariff: <span className="font-serif text-base text-charcoal">€980</span>
                  </div>
                </div>
              </div>

              {/* Recent Reservations Table preview */}
              <div className="bg-white border border-sand/40 shadow-xs">
                <div className="p-6 border-b border-sand/30 flex items-center justify-between">
                  <h3 className="font-serif text-xl text-charcoal">Recent Reservation Enquiries</h3>
                  <button
                    onClick={() => setActiveTab('reservations')}
                    className="text-xs uppercase tracking-luxury text-bronze hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>View All {reservations.length}</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                      <tr>
                        <th className="py-3 px-6">Booking ID</th>
                        <th className="py-3 px-6">Guest</th>
                        <th className="py-3 px-6">Suite</th>
                        <th className="py-3 px-6">Dates</th>
                        <th className="py-3 px-6">Amount</th>
                        <th className="py-3 px-6">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand/20">
                      {reservations.slice(0, 4).map((res) => (
                        <tr key={res.id} className="hover:bg-ivory/50">
                          <td className="py-3.5 px-6 font-mono text-bronze font-medium">{res.bookingCode}</td>
                          <td className="py-3.5 px-6 font-medium text-charcoal">{res.guestName}</td>
                          <td className="py-3.5 px-6 text-charcoal/70">{res.roomType}</td>
                          <td className="py-3.5 px-6 text-charcoal/60">{res.checkIn} to {res.checkOut}</td>
                          <td className="py-3.5 px-6 font-serif text-sm">€{res.totalAmount.toLocaleString()}</td>
                          <td className="py-3.5 px-6">
                            <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-xs font-medium ${
                              res.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                              res.status === 'Checked In' ? 'bg-blue-100 text-blue-800' :
                              res.status === 'Checked Out' ? 'bg-gray-100 text-gray-700' :
                              res.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {res.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RESERVATIONS */}
          {activeTab === 'reservations' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-1 items-center gap-3 max-w-md">
                  <div className="relative flex-1">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
                    <input
                      type="text"
                      placeholder="Search guest name, code, or email..."
                      value={resSearch}
                      onChange={(e) => setResSearch(e.target.value)}
                      className="w-full bg-white border border-sand/60 pl-9 pr-4 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                    />
                  </div>
                  <select
                    value={resStatusFilter}
                    onChange={(e) => setResStatusFilter(e.target.value)}
                    className="bg-white border border-sand/60 px-3 py-2.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Checked In">Checked In</option>
                    <option value="Checked Out">Checked Out</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button
                  onClick={() => setIsAddingReservation(true)}
                  className="px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors flex items-center gap-2 font-medium shadow-xs"
                >
                  <Plus size={14} />
                  <span>New Reservation</span>
                </button>
              </div>

              {/* Reservations Table */}
              <div className="bg-white border border-sand/40 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                    <tr>
                      <th className="py-3.5 px-6">Booking Code</th>
                      <th className="py-3.5 px-6">Guest Info</th>
                      <th className="py-3.5 px-6">Room / Suite</th>
                      <th className="py-3.5 px-6">Check In / Out</th>
                      <th className="py-3.5 px-6">Guests</th>
                      <th className="py-3.5 px-6">Total Tariff</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/20">
                    {reservations
                      .filter((r) => {
                        const matchesSearch =
                          r.guestName.toLowerCase().includes(resSearch.toLowerCase()) ||
                          r.bookingCode.toLowerCase().includes(resSearch.toLowerCase()) ||
                          r.email.toLowerCase().includes(resSearch.toLowerCase());
                        const matchesStatus = resStatusFilter === 'All' || r.status === resStatusFilter;
                        return matchesSearch && matchesStatus;
                      })
                      .map((res) => (
                        <tr key={res.id} className="hover:bg-ivory/50">
                          <td className="py-4 px-6 font-mono text-bronze font-medium">{res.bookingCode}</td>
                          <td className="py-4 px-6">
                            <div className="font-medium text-charcoal">{res.guestName}</div>
                            <div className="text-[11px] text-charcoal/50">{res.email}</div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="font-medium text-charcoal">{res.roomNumber}</span>
                            <span className="block text-[11px] text-charcoal/60">{res.roomType}</span>
                          </td>
                          <td className="py-4 px-6 text-charcoal/70">
                            <div>{res.checkIn}</div>
                            <div className="text-[11px] text-charcoal/50">{res.checkOut}</div>
                          </td>
                          <td className="py-4 px-6 text-charcoal/70">{res.guestsCount}</td>
                          <td className="py-4 px-6 font-serif text-sm">€{res.totalAmount.toLocaleString()}</td>
                          <td className="py-4 px-6">
                            <select
                              value={res.status}
                              onChange={(e) => {
                                const newStatus = e.target.value as any;
                                setReservations(reservations.map(item => item.id === res.id ? { ...item, status: newStatus } : item));
                                triggerNotification(`Status for ${res.bookingCode} updated to ${newStatus}.`);
                              }}
                              className="text-xs bg-transparent border border-sand/60 px-2 py-1 font-medium focus:outline-none focus:border-bronze"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Checked In">Checked In</option>
                              <option value="Checked Out">Checked Out</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2">
                            <button
                              onClick={() => handleDeleteReservation(res.id)}
                              className="p-1.5 text-charcoal/40 hover:text-red-600 transition-colors"
                              title="Delete reservation"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* Add Reservation Modal */}
              {isAddingReservation && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-xs">
                  <div className="bg-ivory border border-sand/40 max-w-lg w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-serif text-2xl text-charcoal">Add New Reservation</h3>
                      <button onClick={() => setIsAddingReservation(false)}><X size={20} /></button>
                    </div>
                    <form onSubmit={handleCreateReservation} className="space-y-4">
                      <div>
                        <label className="block text-xs uppercase text-charcoal/70 mb-1">Guest Full Name</label>
                        <input
                          type="text"
                          required
                          value={newRes.guestName}
                          onChange={(e) => setNewRes({ ...newRes, guestName: e.target.value })}
                          className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Email</label>
                          <input
                            type="email"
                            required
                            value={newRes.email}
                            onChange={(e) => setNewRes({ ...newRes, email: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Phone</label>
                          <input
                            type="tel"
                            required
                            value={newRes.phone}
                            onChange={(e) => setNewRes({ ...newRes, phone: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Suite / Room Type</label>
                          <select
                            value={newRes.roomType}
                            onChange={(e) => setNewRes({ ...newRes, roomType: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          >
                            {rooms.map(r => (
                              <option key={r.id} value={r.type}>{r.type} ({r.number})</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Room Number</label>
                          <input
                            type="text"
                            value={newRes.roomNumber}
                            onChange={(e) => setNewRes({ ...newRes, roomNumber: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Check In</label>
                          <input
                            type="date"
                            required
                            value={newRes.checkIn}
                            onChange={(e) => setNewRes({ ...newRes, checkIn: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Check Out</label>
                          <input
                            type="date"
                            required
                            value={newRes.checkOut}
                            onChange={(e) => setNewRes({ ...newRes, checkOut: e.target.value })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Total Amount (€)</label>
                          <input
                            type="number"
                            required
                            value={newRes.totalAmount}
                            onChange={(e) => setNewRes({ ...newRes, totalAmount: Number(e.target.value) })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase text-charcoal/70 mb-1">Initial Status</label>
                          <select
                            value={newRes.status}
                            onChange={(e) => setNewRes({ ...newRes, status: e.target.value as any })}
                            className="w-full bg-white border border-sand/60 px-3 py-2 text-xs"
                          >
                            <option value="Confirmed">Confirmed</option>
                            <option value="Checked In">Checked In</option>
                            <option value="Pending">Pending</option>
                          </select>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-sand/40 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setIsAddingReservation(false)}
                          className="px-5 py-2 border border-charcoal/30 text-xs uppercase tracking-luxury"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-6 py-2 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                        >
                          Confirm & Save
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SUITES & ROOMS */}
          {activeTab === 'rooms' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-charcoal/60">
                  Estate Inventory: {rooms.length} Suites Configured
                </span>
                <button
                  onClick={() => {
                    const roomNum = `DLX-${Math.floor(100 + Math.random() * 900)}`;
                    const created: AdminRoom = {
                      id: `rm-${Date.now()}`,
                      number: roomNum,
                      type: 'Deluxe Room',
                      category: 'Deluxe',
                      floor: '1st Floor West',
                      capacity: 2,
                      pricePerNight: 480,
                      status: 'Available',
                      amenities: ['Garden View', 'Rain Shower'],
                      description: 'Intimate guest retreat with courtyard view.',
                      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
                    };
                    setRooms([...rooms, created]);
                    triggerNotification(`Added room ${roomNum}.`);
                  }}
                  className="px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus size={14} />
                  <span>Add Room Unit</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((rm) => (
                  <div key={rm.id} className="bg-white border border-sand/40 overflow-hidden shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="h-44 overflow-hidden relative">
                        <img src={rm.image} alt={rm.type} className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-charcoal/80 text-sand text-[10px] uppercase tracking-wider px-2.5 py-1">
                          {rm.number}
                        </div>
                        <div className="absolute top-3 right-3">
                          <select
                            value={rm.status}
                            onChange={(e) => {
                              const newStatus = e.target.value as any;
                              setRooms(rooms.map(item => item.id === rm.id ? { ...item, status: newStatus } : item));
                              triggerNotification(`${rm.number} status set to ${newStatus}.`);
                            }}
                            className={`text-[10px] uppercase tracking-wider px-2.5 py-1 font-medium border-0 focus:outline-none ${
                              rm.status === 'Available' ? 'bg-emerald-600 text-white' :
                              rm.status === 'Occupied' ? 'bg-charcoal text-white' :
                              rm.status === 'Maintenance' ? 'bg-amber-600 text-white' :
                              'bg-sand text-charcoal'
                            }`}
                          >
                            <option value="Available">Available</option>
                            <option value="Occupied">Occupied</option>
                            <option value="Maintenance">Maintenance</option>
                            <option value="Reserved">Reserved</option>
                          </select>
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-serif text-xl text-charcoal">{rm.type}</h4>
                          <span className="font-serif text-lg text-charcoal">€{rm.pricePerNight} <span className="text-xs font-sans text-charcoal/50">/nt</span></span>
                        </div>
                        <p className="text-xs text-charcoal/70 line-clamp-2">{rm.description}</p>
                        <div className="text-[11px] text-charcoal/50 flex items-center justify-between pt-2 border-t border-sand/30">
                          <span>{rm.floor}</span>
                          <span>Cap: {rm.capacity} Guests</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 border-t border-sand/20 mt-2 flex justify-between items-center text-xs">
                      <span className="text-bronze font-medium uppercase tracking-wider text-[10px]">{rm.category}</span>
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete room ${rm.number}?`)) {
                            setRooms(rooms.filter(item => item.id !== rm.id));
                            triggerNotification(`Room ${rm.number} deleted.`);
                          }
                        }}
                        className="text-charcoal/40 hover:text-red-600 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GUEST DIRECTORY */}
          {activeTab === 'guests' && (
            <div className="space-y-6">
              <div className="bg-white border border-sand/40 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                    <tr>
                      <th className="py-3.5 px-6">Guest Profile</th>
                      <th className="py-3.5 px-6">Country</th>
                      <th className="py-3.5 px-6">Lifetime Stays</th>
                      <th className="py-3.5 px-6">Total Tariff Spent</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6">Bespoke Preferences</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/20">
                    {guests.map((g) => (
                      <tr key={g.id} className="hover:bg-ivory/50">
                        <td className="py-4 px-6">
                          <div className="font-medium text-charcoal">{g.name}</div>
                          <div className="text-[11px] text-charcoal/50">{g.email} • {g.phone}</div>
                        </td>
                        <td className="py-4 px-6 text-charcoal/70">{g.country}</td>
                        <td className="py-4 px-6 font-medium text-charcoal">{g.totalStays} visits</td>
                        <td className="py-4 px-6 font-serif text-sm">€{g.totalSpent.toLocaleString()}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-xs font-medium ${
                            g.status === 'VIP' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {g.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-charcoal/70 max-w-xs truncate">{g.preferences}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: STAFF ATELIER */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-charcoal/60">Active Hotel Staff: {staff.length}</span>
                <button
                  onClick={() => {
                    const newStaffRecord: AdminStaff = {
                      id: `st-${Date.now()}`,
                      employeeId: `EMP-00${staff.length + 1}`,
                      name: 'Lorenzo Costa',
                      role: 'Junior Sommelier',
                      department: 'Food & Beverage',
                      email: 'l.costa@sunflowerhotel.luxury',
                      phone: '+39 0184 928 109',
                      status: 'Active',
                      shift: 'Evening'
                    };
                    setStaff([...staff, newStaffRecord]);
                    triggerNotification('Added Lorenzo Costa to staff directory.');
                  }}
                  className="px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus size={14} />
                  <span>Add Team Member</span>
                </button>
              </div>

              <div className="bg-white border border-sand/40 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                    <tr>
                      <th className="py-3.5 px-6">ID & Staff Name</th>
                      <th className="py-3.5 px-6">Role</th>
                      <th className="py-3.5 px-6">Department</th>
                      <th className="py-3.5 px-6">Shift</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/20">
                    {staff.map((st) => (
                      <tr key={st.id} className="hover:bg-ivory/50">
                        <td className="py-4 px-6">
                          <span className="font-mono text-bronze text-[11px] block">{st.employeeId}</span>
                          <span className="font-medium text-charcoal">{st.name}</span>
                        </td>
                        <td className="py-4 px-6 text-charcoal/80">{st.role}</td>
                        <td className="py-4 px-6 text-charcoal/70">{st.department}</td>
                        <td className="py-4 px-6 text-charcoal/60">{st.shift}</td>
                        <td className="py-4 px-6">
                          <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-emerald-100 text-emerald-800">
                            {st.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => {
                              if (window.confirm(`Remove staff record for ${st.name}?`)) {
                                setStaff(staff.filter(s => s.id !== st.id));
                                triggerNotification(`Removed ${st.name} from staff directory.`);
                              }
                            }}
                            className="text-charcoal/40 hover:text-red-600 p-1"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: DINING & MENU */}
          {activeTab === 'dining' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-charcoal/60">
                  Aura Menu Inventory: {menuItems.length} Culinary Items
                </span>
                <button
                  onClick={() => {
                    const newItem: MenuItem = {
                      id: `dish-${Date.now()}`,
                      name: 'Heirloom Beet & Goat Curd Tartlet',
                      category: 'Starters',
                      description: 'Crisp buckwheat pastry, salt-baked golden beets, and wild thyme reduction.',
                      price: 28,
                      dietary: 'Vegetarian'
                    };
                    setMenuItems([newItem, ...menuItems]);
                    triggerNotification('Added new seasonal starter to menu.');
                  }}
                  className="px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus size={14} />
                  <span>Add Menu Item</span>
                </button>
              </div>

              <div className="bg-white border border-sand/40 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                    <tr>
                      <th className="py-3.5 px-6">Dish Name</th>
                      <th className="py-3.5 px-6">Category</th>
                      <th className="py-3.5 px-6">Description</th>
                      <th className="py-3.5 px-6">Price</th>
                      <th className="py-3.5 px-6">Dietary</th>
                      <th className="py-3.5 px-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/20">
                    {menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-ivory/50">
                        <td className="py-3.5 px-6 font-medium text-charcoal">{item.name}</td>
                        <td className="py-3.5 px-6 text-bronze uppercase tracking-wider text-[11px] font-medium">{item.category}</td>
                        <td className="py-3.5 px-6 text-charcoal/70 max-w-sm truncate">{item.description}</td>
                        <td className="py-3.5 px-6 font-serif text-sm">€{item.price}</td>
                        <td className="py-3.5 px-6 text-charcoal/60">{item.dietary || '—'}</td>
                        <td className="py-3.5 px-6 text-right">
                          <button
                            onClick={() => {
                              setMenuItems(menuItems.filter(m => m.id !== item.id));
                              triggerNotification(`Removed ${item.name} from menu.`);
                            }}
                            className="text-charcoal/40 hover:text-red-600 p-1"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: SERVICES / WELLNESS */}
          {activeTab === 'services' && (
            <div className="bg-white p-8 border border-sand/40 shadow-xs space-y-6">
              <h3 className="font-serif text-2xl text-charcoal">Somatic Wellness Atelier Services</h3>
              <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                Configure subterranean treatment durations, pricing, and master practitioner schedules.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-sand/40 space-y-2">
                  <div className="flex justify-between font-serif text-lg">
                    <span>Somatic Stone & Botanical Oil</span>
                    <span>€260 (90 Mins)</span>
                  </div>
                  <p className="text-xs text-charcoal/60">Volcanic basalt warm stone myofascial release.</p>
                </div>
                <div className="p-4 border border-sand/40 space-y-2">
                  <div className="flex justify-between font-serif text-lg">
                    <span>Marine Collagen Facial</span>
                    <span>€220 (75 Mins)</span>
                  </div>
                  <p className="text-xs text-charcoal/60">Kelp micro-circulatory restorative facial.</p>
                </div>
              </div>
              <div className="pt-4 border-t border-sand/30 flex justify-end">
                <button
                  onClick={() => triggerNotification('Wellness treatment inventory synchronized.')}
                  className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                >
                  Save Wellness Configuration
                </button>
              </div>
            </div>
          )}

          {/* TAB 8: GALLERY MANAGEMENT */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-charcoal/60">
                  Curated Monograph Images: {galleryList.length} Photos
                </span>
                <button
                  onClick={() => {
                    const newPhoto: GalleryItem = {
                      id: `img-${Date.now()}`,
                      title: 'Twilight Over Solarium Terrace',
                      category: 'Architecture',
                      caption: 'Warm shadows cast by centenary cypress trees onto travertine stone.',
                      location: 'Eastern Sea Loggia',
                      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
                      aspect: 'landscape'
                    };
                    setGalleryList([newPhoto, ...galleryList]);
                    triggerNotification('Added new visual to gallery monograph.');
                  }}
                  className="px-5 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors flex items-center gap-2 font-medium"
                >
                  <Plus size={14} />
                  <span>Add Photo Record</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryList.map((item) => (
                  <div key={item.id} className="bg-white border border-sand/40 overflow-hidden shadow-xs">
                    <div className="h-44 overflow-hidden relative">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute top-2 left-2 bg-charcoal/80 text-sand text-[10px] uppercase px-2 py-0.5">
                        {item.category}
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <h5 className="font-serif text-lg text-charcoal">{item.title}</h5>
                      <p className="text-xs text-charcoal/60 line-clamp-2">{item.caption}</p>
                      <div className="pt-2 border-t border-sand/30 flex justify-between items-center text-xs">
                        <span className="text-bronze text-[11px]">{item.location}</span>
                        <button
                          onClick={() => {
                            setGalleryList(galleryList.filter(g => g.id !== item.id));
                            triggerNotification('Gallery image removed.');
                          }}
                          className="text-charcoal/40 hover:text-red-600"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="bg-white border border-sand/40 shadow-xs overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-ivory border-b border-sand/40 text-[10px] uppercase tracking-wider text-charcoal/60">
                    <tr>
                      <th className="py-3.5 px-6">Date</th>
                      <th className="py-3.5 px-6">Guest Contact</th>
                      <th className="py-3.5 px-6">Subject & Message</th>
                      <th className="py-3.5 px-6">Status</th>
                      <th className="py-3.5 px-6">Admin Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand/20">
                    {inquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-ivory/50">
                        <td className="py-4 px-6 text-charcoal/60">{inq.date}</td>
                        <td className="py-4 px-6">
                          <div className="font-medium text-charcoal">{inq.guestName}</div>
                          <div className="text-[11px] text-charcoal/50">{inq.email}</div>
                        </td>
                        <td className="py-4 px-6 max-w-sm">
                          <div className="font-medium text-charcoal">{inq.subject}</div>
                          <div className="text-xs text-charcoal/70 line-clamp-2">{inq.message}</div>
                        </td>
                        <td className="py-4 px-6">
                          <select
                            value={inq.status}
                            onChange={(e) => {
                              const newStatus = e.target.value as any;
                              setInquiries(inquiries.map(item => item.id === inq.id ? { ...item, status: newStatus } : item));
                              triggerNotification(`Inquiry status updated to ${newStatus}.`);
                            }}
                            className="bg-transparent border border-sand/60 px-2 py-1 text-xs focus:outline-none"
                          >
                            <option value="New">New</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                          </select>
                        </td>
                        <td className="py-4 px-6 text-charcoal/60 italic text-xs">{inq.adminNotes || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 10: WEBSITE CONTENT CMS */}
          {activeTab === 'content' && (
            <div className="bg-white p-6 sm:p-10 border border-sand/40 shadow-xs space-y-8 max-w-4xl">
              <div>
                <h3 className="font-serif text-2xl text-charcoal mb-1">Public Website Content Editor</h3>
                <p className="text-xs text-charcoal/60">
                  Update public homepage headings, philosophy text, and direct hotel contact details. Stored locally.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                    Hero Main Headline
                  </label>
                  <input
                    type="text"
                    value={content.heroHeadline}
                    onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })}
                    className="w-full bg-ivory border border-sand/60 px-4 py-2.5 text-xs text-charcoal font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                    Hero Subtitle Narrative
                  </label>
                  <textarea
                    rows={2}
                    value={content.heroSubtitle}
                    onChange={(e) => setContent({ ...content, heroSubtitle: e.target.value })}
                    className="w-full bg-ivory border border-sand/60 px-4 py-2.5 text-xs text-charcoal resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                    About Philosophy Narrative
                  </label>
                  <textarea
                    rows={3}
                    value={content.aboutPhilosophy}
                    onChange={(e) => setContent({ ...content, aboutPhilosophy: e.target.value })}
                    className="w-full bg-ivory border border-sand/60 px-4 py-2.5 text-xs text-charcoal resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                      Hotel Address
                    </label>
                    <input
                      type="text"
                      value={content.contactAddress}
                      onChange={(e) => setContent({ ...content, contactAddress: e.target.value })}
                      className="w-full bg-ivory border border-sand/60 px-4 py-2.5 text-xs text-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                      Concierge Telephone
                    </label>
                    <input
                      type="text"
                      value={content.contactPhone}
                      onChange={(e) => setContent({ ...content, contactPhone: e.target.value })}
                      className="w-full bg-ivory border border-sand/60 px-4 py-2.5 text-xs text-charcoal"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-sand/40 flex justify-between items-center">
                  <span className="text-xs text-charcoal/60">Changes persist to prototype browser storage</span>
                  <button
                    onClick={() => triggerNotification('Website content published successfully to local preview.')}
                    className="px-8 py-3 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors font-medium shadow-xs"
                  >
                    Save & Publish Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 11: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white p-6 sm:p-10 border border-sand/40 shadow-xs space-y-6 max-w-3xl">
              <h3 className="font-serif text-2xl text-charcoal">Hotel Configuration & Policies</h3>
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-charcoal/70 uppercase mb-1">Standard Check-In Time</label>
                    <input type="text" defaultValue="15:00" className="w-full bg-ivory border border-sand/60 px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-charcoal/70 uppercase mb-1">Standard Check-Out Time</label>
                    <input type="text" defaultValue="11:00" className="w-full bg-ivory border border-sand/60 px-3 py-2" />
                  </div>
                </div>
                <div>
                  <label className="block text-charcoal/70 uppercase mb-1">Primary Operational Currency</label>
                  <select defaultValue="EUR" className="w-full bg-ivory border border-sand/60 px-3 py-2">
                    <option value="EUR">Euro (€ - EUR)</option>
                    <option value="USD">US Dollar ($ - USD)</option>
                    <option value="GBP">British Pound (£ - GBP)</option>
                    <option value="CHF">Swiss Franc (CHF)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-charcoal/70 uppercase mb-1">Cancellation Policy</label>
                  <textarea
                    rows={2}
                    defaultValue="Complimentary cancellation up to 14 days prior to arrival. 50% deposit retained thereafter."
                    className="w-full bg-ivory border border-sand/60 px-3 py-2 resize-none"
                  />
                </div>
              </div>
              <div className="pt-4 border-t border-sand/30 flex justify-end">
                <button
                  onClick={() => triggerNotification('Hotel settings updated.')}
                  className="px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors"
                >
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
