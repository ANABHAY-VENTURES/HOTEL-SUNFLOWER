# SUNFLOWER — Luxury Boutique Hotel & Management Atelier

> "A Place to Pause. A Space to Belong."

A world-class, responsive, luxury hospitality web application and administrative management console built with React, Vite, TypeScript, Tailwind CSS, Lenis, and Framer Motion.

---

## Brand Architecture & Design System

- **Palette**:
  - Warm Ivory (`#F5F1E9` / `#FAF8F4`) — Primary background and lightness
  - Sand Beige (`#D8CBB8`) — Tactile borders, badges, and accents
  - Charcoal Deep (`#292824` / `#1D1C19`) — Editorial typography and evening darkness
  - Muted Bronze (`#A58B68` / `#8C7454`) — Refined hairlines and luxury highlights
  - Soft White (`#FFFFFF`) — Card containers and light contrast
- **Typography**:
  - Headings & Editorial Display: **Cormorant Garamond**
  - Clean Body & Operational Data: **Manrope**
- **Motion System**:
  - Physics-based smooth scrolling via **Lenis**.
  - Cinematic emblem and letter-tracking entrance sequence via `PageLoader`.
  - Non-intrusive parallax, image hover scales (`scale: 1.08`), and clipping transitions.
  - Reduced-motion accessibility fallback.

---

## Key Modules & Features

### 1. Customer-Facing Boutique Experience
- **Cinematic Hero**: Ambient zoom, dual parallax shift, and animated scroll indicator.
- **Editorial About**: Asymmetric composition framing Mediterranean heritage and organic values.
- **Accommodations (5 Categories)**:
  - *Deluxe Room* (€480/nt)
  - *Premium Room* (€650/nt)
  - *Executive Suite* (€950/nt)
  - *Family Suite* (€1,250/nt)
  - *Luxury Suite* (€1,650/nt)
- **Suite Discovery & Details Modal**: Multi-image gallery with prev/next navigation, dimensions, aspect, and direct availability trigger.
- **Interactive Booking Engine**:
  - Dynamic night calculation.
  - Rate breakdown ($Rate \times Nights \times Rooms + 10\%$ service charge).
  - Date conflict and overlap validation.
  - Simulated booking confirmation code (`SUN-XXXX`) automatically synchronized to the administrative ledger.
- **Aura Restaurant & Tasting Cellar**: Seasonal breakfast, lunch, and dinner highlights + Interactive Menu Modal.
- **Somatic Wellness & Spa**: 4 signature treatments + Frontend Appointment Scheduling Modal.
- **The Travertine Pool**: 30-meter naturally heated infinity pool showcase.
- **Curated Experiences**: Romantic dining, family pasta atelier, ridge nature walks, jubilee celebrations, dawn pranayama, and private wooden yacht voyages with interactive inquiry modal.
- **Visual Monograph Gallery**: 7 filterable categories with fullscreen keyboard-navigated Lightbox (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Location & Destination**: Maps, GPS coordinates, arrival logistics, and nearby excursions.
- **Testimonials & Chronicle Footer**: Editorial slider and newsletter subscription.

### 2. Hotel Management Admin Dashboard (`/admin` or `#admin`)
- **Simulated Authentication**:
  - Gatekeeper login with show/hide password, remember me, and demo credentials.
  - Route protection for administrative views.
  - **Demo Email**: `admin@sunflowerhotel.luxury`
  - **Demo Password**: `sunflower2026`
- **Dashboard Overview**:
  - Dynamic KPI cards (Total Reservations, Today's Check-ins, Check-outs, Available/Occupied Suites, Revenue).
  - Trajectory analytics chart & estate inventory progress bars.
  - Recent reservations preview ledger.
- **Reservations Module**: Full CRUD with search, status filtering (*Confirmed*, *Checked In*, *Checked Out*, *Pending*, *Cancelled*), and deletion.
- **Suite & Room Inventory**: Status management (*Available*, *Occupied*, *Maintenance*, *Reserved*) with real-time occupancy updates.
- **Guest Directory**: VIP status badges, lifetime visits, total spend, and bespoke preferences.
- **Staff Atelier**: Directory by department (Management, F&B, Front Office, Spa, Housekeeping).
- **Dining & Services**: Menu item CRUD with pricing, categories, and dietary tags.
- **Gallery Manager**: Photo monograph additions and removals.
- **Website CMS**: Live content editing (Hero headline, subtitle, philosophy narrative, hotel telephone, address) with instantaneous preview synchronization.
- **Guest Inquiries**: Inbox with status workflow (*New*, *In Progress*, *Resolved*) and internal admin notes.
- **Hotel Settings**: Check-in/check-out hours, base currency, and cancellation policy.

### 3. Bidirectional Data Synchronization
- Unified shared state management via [`src/services/storageService.ts`](file:///f:/PROJECT/HOTEL-SUNFLOWER/src/services/storageService.ts).
- Customer bookings instantly appear in the Admin Reservations ledger.
- Admin changes to rooms, dining menus, visual monographs, and website copy instantly update the public customer view without page reloads.

---

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **Smooth Scrolling**: Lenis
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## Setup & Execution

### 1. Installation
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at [http://localhost:3000](http://localhost:3000).

### 3. Build & Production Verification
```bash
npm run build
npm run preview
```

---

## Prototype Notice
All pricing, reservations, menus, and authentication flows are simulated via a unified client-side `localStorage` data service for demonstration and design evaluation purposes. Real-world commercial deployment requires a secure backend database, payment gateway, and certified authentication authority.
