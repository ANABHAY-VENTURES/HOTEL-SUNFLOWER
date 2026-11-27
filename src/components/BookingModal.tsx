import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Check, Sparkles, AlertCircle, Info, Home } from 'lucide-react';
import { StorageService } from '../services/storageService';
import { Room } from '../data/hotelData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoomId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialRoomId }) => {
  const [rooms, setRooms] = useState<Room[]>(() => StorageService.getRooms());
  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomId || rooms[0]?.id || '');
  const [checkIn, setCheckIn] = useState<string>('2026-12-10');
  const [checkOut, setCheckOut] = useState<string>('2026-12-15');
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const [createdBookingCode, setCreatedBookingCode] = useState<string>('');

  // Subscribe to room updates
  React.useEffect(() => {
    const unsubscribe = StorageService.subscribe(() => {
      const updatedRooms = StorageService.getRooms();
      setRooms(updatedRooms);
    });
    return unsubscribe;
  }, []);

  // Sync initialRoomId when modal opens with a specific room
  React.useEffect(() => {
    if (initialRoomId) {
      setSelectedRoomId(initialRoomId);
    } else if (rooms.length > 0 && !selectedRoomId) {
      setSelectedRoomId(rooms[0].id);
    }
  }, [initialRoomId, rooms, selectedRoomId]);

  const currentRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  // Dynamic night calculation
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [checkIn, checkOut]);

  // Handle Date changes with validation
  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    if (checkOut && new Date(newCheckIn) >= new Date(checkOut)) {
      setDateError('Check-out date must be after check-in date.');
    } else {
      setDateError(null);
    }
  };

  const handleCheckOutChange = (newCheckOut: string) => {
    setCheckOut(newCheckOut);
    if (checkIn && new Date(newCheckOut) <= new Date(checkIn)) {
      setDateError('Check-out date must be after check-in date.');
    } else {
      setDateError(null);
    }
  };

  // Pricing calculations
  const estimatedRoomTotal = (currentRoom?.pricePerNight || 500) * (nights || 1) * roomsCount;
  const serviceCharge = Math.round(estimatedRoomTotal * 0.1);
  const estimatedGrandTotal = estimatedRoomTotal + serviceCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      setDateError('Please select a valid check-out date later than check-in.');
      return;
    }

    // Check for room date conflicts
    if (currentRoom) {
      const isOverlapped = StorageService.checkOverlap(currentRoom.name, checkIn, checkOut);
      if (isOverlapped) {
        setDateError(`Notice: ${currentRoom.name} already has a reservation for these dates. Please choose alternative dates.`);
        return;
      }
    }

    setDateError(null);

    // Save into synchronized shared storage so admin sees it instantly!
    const generatedCode = `SUN-${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedBookingCode(generatedCode);

    StorageService.addReservation({
      id: `res-${Date.now()}`,
      bookingCode: generatedCode,
      guestName: name || 'Valued Guest',
      email: email || 'guest@sunflowerhotel.luxury',
      phone: phone || '+39 0184 000 000',
      roomType: currentRoom ? currentRoom.name : 'Deluxe Room',
      roomNumber: 'TBD upon arrival',
      checkIn,
      checkOut,
      guestsCount: adults + children,
      totalAmount: estimatedGrandTotal,
      paymentStatus: 'Paid',
      status: 'Confirmed',
      specialRequests
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  if (!currentRoom) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl bg-ivory text-charcoal border border-sand/40 shadow-2xl p-6 sm:p-10 z-10 max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 p-2 text-charcoal/60 hover:text-charcoal transition-colors focus:outline-none"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-sand/30 flex items-center justify-center text-bronze">
                  <Check size={32} />
                </div>
                <div className="text-center mb-6">
                  <span className="text-xs uppercase tracking-luxury text-bronze block mb-2 font-medium">Demo Reservation Synchronized</span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-charcoal mb-2">We Look Forward to Welcoming You.</h3>
                  <p className="text-charcoal/70 max-w-md mx-auto text-sm font-light">
                    Thank you, <span className="font-medium text-charcoal">{name || 'Honored Guest'}</span>. Your reservation code is <span className="font-mono text-bronze font-semibold">{createdBookingCode}</span>. This booking is now live in the Hotel Administration Console!
                  </p>
                </div>

                {/* Booking Summary Box */}
                <div className="bg-white p-6 border border-sand/60 space-y-3 mb-6 text-xs text-charcoal/80">
                  <div className="font-serif text-base text-charcoal font-medium border-b border-sand/40 pb-2 flex justify-between items-center">
                    <span>{currentRoom.name}</span>
                    <span className="text-xs font-sans text-bronze uppercase tracking-wider">{currentRoom.category}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <span className="text-charcoal/50 block">Dates:</span>
                      <span className="font-medium text-charcoal">{checkIn} to {checkOut} ({nights} {nights === 1 ? 'Night' : 'Nights'})</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 block">Guests & Rooms:</span>
                      <span className="font-medium text-charcoal">{adults} Adults{children > 0 ? `, ${children} Children` : ''} • {roomsCount} Room</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 block">Nightly Rate:</span>
                      <span className="font-medium text-charcoal">€{currentRoom.pricePerNight}</span>
                    </div>
                    <div>
                      <span className="text-charcoal/50 block">Estimated Demo Total:</span>
                      <span className="font-medium text-charcoal text-sm">€{estimatedGrandTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-sand/20 border border-sand/40 flex items-start gap-3 mb-8">
                  <Info size={16} className="text-bronze shrink-0 mt-0.5" />
                  <p className="text-[11px] text-charcoal/70 leading-relaxed font-light">
                    <strong>Synchronized Prototype Demonstration:</strong> You can open the <strong>Admin Dashboard</strong> (click "Staff / Admin" at the bottom right) to review, confirm, or edit this live reservation record under the Reservations view.
                  </p>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleReset}
                    className="px-8 py-3.5 bg-charcoal text-ivory hover:bg-bronze transition-colors text-xs uppercase tracking-luxury font-medium"
                  >
                    Return to Exploration
                  </button>
                </div>
              </motion.div>
            ) : (
              <div>
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={14} className="text-bronze" />
                    <span className="text-xs uppercase tracking-luxury text-bronze font-medium">Bespoke Hospitality</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal tracking-wide">
                    Reserve Your Stay
                  </h2>
                  <p className="text-charcoal/70 text-sm mt-1 font-light">
                    "Find Your Perfect Escape." — Select your dates, suite category, and preferences.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Suite Selector */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                      Select Suite or Villa
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="w-full bg-white border border-sand/60 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                    >
                      {rooms.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} ({room.category}) — Sample €{room.pricePerNight} / night
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates with validation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium flex items-center gap-1.5">
                        <Calendar size={13} className="text-bronze" /> Check-in Date
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium flex items-center gap-1.5">
                        <Calendar size={13} className="text-bronze" /> Check-out Date
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => handleCheckOutChange(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      />
                    </div>
                  </div>

                  {/* Date error alert */}
                  {dateError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-xs border border-red-200">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{dateError}</span>
                    </div>
                  )}

                  {/* Guests (Adults & Children) + Rooms */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium flex items-center gap-1.5">
                        <Users size={13} className="text-bronze" /> Adults
                      </label>
                      <select
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      >
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                        Children
                      </label>
                      <select
                        value={children}
                        onChange={(e) => setChildren(Number(e.target.value))}
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      >
                        {[0, 1, 2, 3].map((num) => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium flex items-center gap-1.5">
                        <Home size={13} className="text-bronze" /> Number of Rooms
                      </label>
                      <select
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      >
                        {[1, 2, 3].map((num) => (
                          <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Elena Rostova"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="guest@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                        Telephone
                      </label>
                      <input
                        type="tel"
                        placeholder="+39 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal/70 mb-2 font-medium">
                      Bespoke Requests & Dietary Needs
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Special arrival transfers, dietary restrictions, wellness rituals..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full bg-white border border-sand/60 px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze font-light resize-none"
                    />
                  </div>

                  {/* Dynamic Pricing Summary */}
                  <div className="bg-sand/20 p-5 border border-sand/50 space-y-2">
                    <div className="flex justify-between items-center text-xs text-charcoal/70">
                      <span>Rate Breakdown:</span>
                      <span>€{currentRoom.pricePerNight} × {nights} {nights === 1 ? 'night' : 'nights'}{roomsCount > 1 ? ` × ${roomsCount} rooms` : ''}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-charcoal/70">
                      <span>Service & Bespoke Care (10%):</span>
                      <span>€{serviceCharge}</span>
                    </div>
                    <div className="pt-2 border-t border-sand/40 flex justify-between items-baseline">
                      <span className="font-serif text-base text-charcoal font-medium">Estimated Booking Total:</span>
                      <span className="font-serif text-2xl text-charcoal font-normal">€{estimatedGrandTotal.toLocaleString()}</span>
                    </div>
                    <p className="text-[10px] text-charcoal/50 pt-1">
                      *Demo calculation only. Instantly synced to administrative reservation ledger.
                    </p>
                  </div>

                  {/* Submit Footer */}
                  <div className="pt-4 border-t border-sand/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] text-charcoal/60">
                      Instant prototype sync • No real card needed
                    </span>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-luxury hover:bg-bronze transition-colors duration-300 font-medium"
                    >
                      Confirm Availability & Request
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
