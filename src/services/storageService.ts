import { ROOMS, Room, GALLERY_ITEMS, GalleryItem } from '../data/hotelData';
import { MENU_ITEMS, MenuItem, SPA_TREATMENTS, SpaTreatment, CURATED_EXPERIENCES, CuratedExperience } from '../data/experienceData';
import {
  AdminReservation,
  AdminGuest,
  AdminStaff,
  AdminInquiry,
  AdminWebsiteContent,
  INITIAL_RESERVATIONS,
  INITIAL_GUESTS,
  INITIAL_STAFF,
  INITIAL_INQUIRIES,
  INITIAL_CONTENT
} from '../admin/data/adminData';

const KEYS = {
  ROOMS: 'sunflower_rooms_shared',
  RESERVATIONS: 'sunflower_reservations_shared',
  GUESTS: 'sunflower_guests_shared',
  STAFF: 'sunflower_staff_shared',
  INQUIRIES: 'sunflower_inquiries_shared',
  CONTENT: 'sunflower_content_shared',
  MENU: 'sunflower_menu_shared',
  SPA: 'sunflower_spa_shared',
  EXPERIENCES: 'sunflower_experiences_shared',
  GALLERY: 'sunflower_gallery_shared',
  AUTH: 'sunflower_admin_auth'
};

// Event listener name for real-time reactivity within the same window
const SYNC_EVENT = 'sunflower_storage_sync';

export const StorageService = {
  // ROOMS
  getRooms(): Room[] {
    const data = localStorage.getItem(KEYS.ROOMS);
    if (!data) {
      localStorage.setItem(KEYS.ROOMS, JSON.stringify(ROOMS));
      return ROOMS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return ROOMS;
    }
  },

  saveRooms(rooms: Room[]): void {
    localStorage.setItem(KEYS.ROOMS, JSON.stringify(rooms));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.ROOMS } }));
  },

  addRoom(newRoom: Room): void {
    const list = this.getRooms();
    this.saveRooms([newRoom, ...list]);
  },

  updateRoom(updatedRoom: Room): void {
    const list = this.getRooms().map((r) => (r.id === updatedRoom.id ? updatedRoom : r));
    this.saveRooms(list);
  },

  deleteRoom(id: string): void {
    const list = this.getRooms().filter((r) => r.id !== id);
    this.saveRooms(list);
  },

  // RESERVATIONS
  getReservations(): AdminReservation[] {
    const data = localStorage.getItem(KEYS.RESERVATIONS);
    if (!data) {
      localStorage.setItem(KEYS.RESERVATIONS, JSON.stringify(INITIAL_RESERVATIONS));
      return INITIAL_RESERVATIONS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_RESERVATIONS;
    }
  },

  saveReservations(reservations: AdminReservation[]): void {
    localStorage.setItem(KEYS.RESERVATIONS, JSON.stringify(reservations));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.RESERVATIONS } }));
  },

  addReservation(reservation: AdminReservation): void {
    const list = this.getReservations();
    this.saveReservations([reservation, ...list]);
  },

  updateReservationStatus(id: string, status: AdminReservation['status']): void {
    const list = this.getReservations().map((r) => (r.id === id ? { ...r, status } : r));
    this.saveReservations(list);
  },

  deleteReservation(id: string): void {
    const list = this.getReservations().filter((r) => r.id !== id);
    this.saveReservations(list);
  },

  // Check for room date conflicts
  checkOverlap(roomId: string, checkIn: string, checkOut: string): boolean {
    const reservations = this.getReservations().filter(
      (r) => r.status !== 'Cancelled' && (r.roomType.includes(roomId) || r.roomNumber === roomId)
    );
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();

    for (const r of reservations) {
      const rStart = new Date(r.checkIn).getTime();
      const rEnd = new Date(r.checkOut).getTime();
      // Overlap condition
      if (start < rEnd && end > rStart) {
        return true;
      }
    }
    return false;
  },

  // GUESTS
  getGuests(): AdminGuest[] {
    const data = localStorage.getItem(KEYS.GUESTS);
    if (!data) {
      localStorage.setItem(KEYS.GUESTS, JSON.stringify(INITIAL_GUESTS));
      return INITIAL_GUESTS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_GUESTS;
    }
  },

  saveGuests(guests: AdminGuest[]): void {
    localStorage.setItem(KEYS.GUESTS, JSON.stringify(guests));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.GUESTS } }));
  },

  // STAFF
  getStaff(): AdminStaff[] {
    const data = localStorage.getItem(KEYS.STAFF);
    if (!data) {
      localStorage.setItem(KEYS.STAFF, JSON.stringify(INITIAL_STAFF));
      return INITIAL_STAFF;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_STAFF;
    }
  },

  saveStaff(staff: AdminStaff[]): void {
    localStorage.setItem(KEYS.STAFF, JSON.stringify(staff));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.STAFF } }));
  },

  // INQUIRIES
  getInquiries(): AdminInquiry[] {
    const data = localStorage.getItem(KEYS.INQUIRIES);
    if (!data) {
      localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(INITIAL_INQUIRIES));
      return INITIAL_INQUIRIES;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_INQUIRIES;
    }
  },

  saveInquiries(inquiries: AdminInquiry[]): void {
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(inquiries));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.INQUIRIES } }));
  },

  addInquiry(inq: AdminInquiry): void {
    const list = this.getInquiries();
    this.saveInquiries([inq, ...list]);
  },

  updateInquiryStatus(id: string, status: AdminInquiry['status']): void {
    const list = this.getInquiries().map((i) => (i.id === id ? { ...i, status } : i));
    this.saveInquiries(list);
  },

  // WEBSITE CONTENT CMS
  getContent(): AdminWebsiteContent {
    const data = localStorage.getItem(KEYS.CONTENT);
    if (!data) {
      localStorage.setItem(KEYS.CONTENT, JSON.stringify(INITIAL_CONTENT));
      return INITIAL_CONTENT;
    }
    try {
      return JSON.parse(data);
    } catch {
      return INITIAL_CONTENT;
    }
  },

  saveContent(content: AdminWebsiteContent): void {
    localStorage.setItem(KEYS.CONTENT, JSON.stringify(content));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.CONTENT } }));
  },

  // DINING MENU
  getMenu(): MenuItem[] {
    const data = localStorage.getItem(KEYS.MENU);
    if (!data) {
      localStorage.setItem(KEYS.MENU, JSON.stringify(MENU_ITEMS));
      return MENU_ITEMS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return MENU_ITEMS;
    }
  },

  saveMenu(menu: MenuItem[]): void {
    localStorage.setItem(KEYS.MENU, JSON.stringify(menu));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.MENU } }));
  },

  // SPA TREATMENTS
  getSpaTreatments(): SpaTreatment[] {
    const data = localStorage.getItem(KEYS.SPA);
    if (!data) {
      localStorage.setItem(KEYS.SPA, JSON.stringify(SPA_TREATMENTS));
      return SPA_TREATMENTS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return SPA_TREATMENTS;
    }
  },

  saveSpaTreatments(treatments: SpaTreatment[]): void {
    localStorage.setItem(KEYS.SPA, JSON.stringify(treatments));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.SPA } }));
  },

  // CURATED EXPERIENCES
  getExperiences(): CuratedExperience[] {
    const data = localStorage.getItem(KEYS.EXPERIENCES);
    if (!data) {
      localStorage.setItem(KEYS.EXPERIENCES, JSON.stringify(CURATED_EXPERIENCES));
      return CURATED_EXPERIENCES;
    }
    try {
      return JSON.parse(data);
    } catch {
      return CURATED_EXPERIENCES;
    }
  },

  saveExperiences(experiences: CuratedExperience[]): void {
    localStorage.setItem(KEYS.EXPERIENCES, JSON.stringify(experiences));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.EXPERIENCES } }));
  },

  // GALLERY
  getGallery(): GalleryItem[] {
    const data = localStorage.getItem(KEYS.GALLERY);
    if (!data) {
      localStorage.setItem(KEYS.GALLERY, JSON.stringify(GALLERY_ITEMS));
      return GALLERY_ITEMS;
    }
    try {
      return JSON.parse(data);
    } catch {
      return GALLERY_ITEMS;
    }
  },

  saveGallery(gallery: GalleryItem[]): void {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(gallery));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: KEYS.GALLERY } }));
  },

  // AUTH STATE
  isAuthenticated(): boolean {
    return localStorage.getItem(KEYS.AUTH) === 'true';
  },

  setAuthenticated(value: boolean): void {
    if (value) {
      localStorage.setItem(KEYS.AUTH, 'true');
    } else {
      localStorage.removeItem(KEYS.AUTH);
    }
  },

  // Subscribe to changes in the same window
  subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(SYNC_EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(SYNC_EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }
};
