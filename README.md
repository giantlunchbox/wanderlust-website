# 🌍 Wanderlust Travel — Full-Stack Tours & Travel Website

A complete, production-ready tours and travel website with a beautiful frontend and full backend API.

---

## 🚀 Quick Start

### Option A: Standalone Frontend (No Server Needed)
Open `public/index.html` directly in your browser. All data is simulated with an in-memory mock API.

### Option B: Full Stack (With Node.js Backend)
```bash
# Install dependencies
npm install

# Start the server
npm start

# Visit http://localhost:3001
```

---

## 🔐 Demo Credentials

| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@wanderlust.com | admin123 |
| User  | jane@example.com | password |

---

## 📋 Features

### Frontend
- **Home Page** — Hero, search bar, featured tours, destinations, testimonials, newsletter
- **Tours Page** — Filter by region, category, difficulty, price; sort options; wishlist
- **Tour Detail** — Gallery, overview, day-by-day itinerary, includes/excludes, reviews
- **Multi-step Booking Flow** — Date picker, traveler count, confirmation
- **Authentication** — Sign in / Register with form validation
- **User Dashboard** — Bookings, wishlist, account settings
- **Admin Panel** — Stats overview, tour management, bookings, users
- **About & Contact Pages** — Team, mission, contact form
- **Destinations** — Regional exploration pages

### Backend (server.js)
- `GET /api/tours` — List tours with filtering, sorting, pagination
- `GET /api/tours/:slug` — Single tour with reviews
- `POST /api/tours` — Create tour (admin only)
- `PUT /api/tours/:id` — Update tour (admin only)
- `DELETE /api/tours/:id` — Delete tour (admin only)
- `POST /api/auth/register` — User registration
- `POST /api/auth/login` — Authentication with token
- `GET /api/auth/me` — Get current user
- `GET /api/bookings` — List bookings
- `POST /api/bookings` — Create booking
- `PUT /api/bookings/:id/cancel` — Cancel booking
- `GET/POST /api/tours/:id/reviews` — Reviews
- `GET/POST /api/wishlist/:tourId` — Wishlist management
- `GET /api/admin/stats` — Admin dashboard stats
- `GET /api/destinations` — Destination regions
- `POST /api/newsletter` — Newsletter subscription
- `POST /api/contact` — Contact form

---

## 🛠 Tech Stack

### Frontend
- **React 18** (via CDN, no build step required)
- **Custom CSS** — CSS variables, animations, responsive grid
- **Google Fonts** — Cormorant Garamond + Syne + DM Sans

### Backend
- **Node.js + Express** — REST API
- **In-memory database** — Ready to swap for MongoDB/PostgreSQL
- **JWT-style token authentication**
- **CORS enabled** for frontend integration

---

## 🎨 Design Highlights

- **Luxury editorial aesthetic** — Cormorant Garamond serif headlines with Syne geometric sans
- **Ember orange + gold** accent palette on warm cream backgrounds
- **Micro-animations** — Hover effects, page transitions, scroll indicators
- **Fully responsive** — Mobile-first design with hamburger nav
- **Sticky booking card** on tour detail pages
- **Multi-image gallery** with thumbnail switching

---

## 📁 Project Structure

```
wanderlust-travel/
├── public/
│   └── index.html       # Complete React frontend (single file)
├── server.js            # Node.js/Express backend API
├── package.json
└── README.md
```
