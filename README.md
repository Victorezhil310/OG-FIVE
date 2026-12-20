# OGI — Premium Movies & TV Series Discovery Platform

OGI is an independent, production-ready, responsive entertainment discovery application built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

## 🌟 Key Features

1. **Universal Device Support**: Fully responsive across Android, iOS, tablets, iPads, Windows, macOS, and Linux desktops with mobile-first layout, bottom navigation drawer, and desktop sidebar navigation. Progressive Web App (PWA) manifest enabled (Package: `com.ogfive.entertainment`).
2. **Cinematic Dark Theme**: Black (`#0a0b0f`) & deep charcoal theme with gold/amber and red accents, poster card hover scale animations, hero backdrop carousels, glassmorphism headers, and skeleton loaders.
3. **TMDB API Integration**: Server-side proxy (`/api/tmdb/[...path]`) that shields TMDB credentials, supports live key configuration and testing directly from the Admin Dashboard, and falls back to curated sample data if unconfigured.
4. **Complete Discovery Catalog**:
   - Movies: Trending, Popular, Top Rated, Now Playing, Upcoming
   - TV Series: Trending, Popular, Top Rated, Airing Today, Seasons & Episode Guides
   - Instant Search: Search by Title, Genre, Release Year, or Cast
   - Media Detail Views: Backdrops, Trailers, Ratings, Cast/Crew, Recommendations, Watchlist toggle
5. **User Portal & Watchlist**: User Registration, Login, Profile Management, Personal Watchlist with local storage sync, and Account Deletion Request.
6. **Admin Dashboard (`/admin`)**:
   - System Overview & API Connection Health Monitor
   - TMDB API Credentials Manager (Paste key, Save, Live Test Connection, Disconnect)
   - User Management (Roles & Subscriptions)
   - Legal Editors (About Page, Privacy Policy, Terms & Conditions)
   - Advertising Placement Controls
7. **Monetization & Subscriptions**:
   - Free Plan (Standard catalog discovery with optional AdSense/AdMob banners)
   - Premium Pass ($4.99/mo or $44.99/yr) for 100% Ad-Free browsing
   - Restore Purchases & Entitlement verification

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation
```bash
# Clone repository
git clone https://github.com/Victorezhil310/OG-FIVE.git
cd OG-FIVE

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 TMDB API Setup & Configuration

1. Get a free API Key from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api).
2. Log into the OGI Admin Panel at `/admin` (or click **Sign In** -> **Admin Login**).
3. Navigate to **TMDB API Credentials** (`/admin/tmdb`).
4. Paste your TMDB API Key and click **Save & Test TMDB API Connection**.
5. The system will verify connection live and immediately connect to TMDB servers!

*Note: Credentials can also be set via environment variable `TMDB_API_KEY=your_key_here` in `.env.local`.*

---

## 🛡️ Admin & Demo Credentials

For testing and demonstration, use the quick login shortcuts on the Sign In page (`/login`):

- **Admin Account**: `admin@ogi.com` (Grants full access to `/admin` dashboard)
- **Demo User Account**: `demo@ogi.com` (Standard subscriber)

---

## 🛠️ Build & Production Deployment

```bash
# Production Build
npm run build

# Start Production Server
npm start
```

---

## 📄 Legal & Attribution Disclaimer

- **TMDB Attribution**: This product uses the TMDB API but is not endorsed or certified by TMDB.
- **Copyright Statement**: OGI does not host, stream, or distribute copyrighted video files. Only legally permitted metadata, posters, trailers, and external links are displayed.
