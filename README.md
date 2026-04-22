# SV9 Marketplace - Xianyu Style

A Xianyu-style marketplace UI built with React 18 + Vite + Tailwind CSS, deployed on Cloudflare Pages.

## Features

- **Xianyu-style Card Feed**: Instagram/Facebook-style card-based product listing
- **Carbon Tracking**: Green CO2 badges for carbon-neutral shipping
- **Logistics Calculator**: Compare shipping providers with CO2 emissions
- **Carbon Dashboard**: Track emissions, offsets, and carbon score
- **Mobile-First Design**: Optimized for iPhone 14 (390px max-width)
- **Bottom Navigation**: 5-tab navigation (Feed, Ship, Carbon, Pay, Profile)

## Pages

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Feed | Product listing feed with 2-column grid |
| `/listing/:id` | ListingDetail | Product detail page with seller info |
| `/sell` | SellForm | Post new listing form |
| `/logistics` | LogisticsPage | Shipping calculator with CO2 comparison |
| `/carbon` | CarbonPage | Carbon dashboard and credit marketplace |
| `/checkout/:id` | CheckoutPage | Payment page with multiple methods |
| `/profile` | ProfilePage | User profile with stats and settings |
| `/login` | LoginPage | JWT authentication |

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State**: Zustand
- **Routing**: React Router DOM
- **Data Fetching**: TanStack Query
- **Backend**: sv9-router (Cloudflare Workers)

## Setup

### Install Dependencies

```bash
cd sv9-marketplace
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000

### Build

```bash
npm run build
```

### Deploy to Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist
```

Or connect to Git for auto-deployment.

## Environment Variables

Create `.env` file:

```env
VITE_API_URL=https://sv9-router.silvercloud-6d5.workers.dev
```

## API Integration

The app connects to `sv9-router` backend:

### Auth
- `POST /auth/login` - JWT authentication

### Logistics
- `POST /logistics/quote` - Get shipping quotes

### Carbon
- `GET /carbon/footprint/:ref_id` - Get carbon footprint
- `GET /carbon/credits` - List available credits
- `POST /carbon/calculate` - Calculate CO2 emissions
- `GET /carbon/dashboard/:shop` - Get carbon dashboard

### Payment
- `POST /payment/create` - Create payment with provider routing

## Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary (Green) | #00C851 | Carbon theme, buttons |
| Secondary (Navy) | #1a1a2e | Dark backgrounds |
| Accent (Gold) | #FFD700 | Premium badges |
| Background | #f8f9fa | Page background |
| Card | #ffffff | Card backgrounds |

## Component Structure

```
src/
  components/
    ListingCard.tsx      ← Xianyu-style product card
    CarbonBadge.tsx      ← Green CO2 badge
    NavBar.tsx           ← Top navigation
    BottomNav.tsx        ← Mobile bottom nav
  pages/
    Feed.tsx             ← Home feed
    ListingDetail.tsx    ← Product detail
    SellForm.tsx         ← Post listing
    LogisticsPage.tsx    ← Shipping calculator
    CarbonPage.tsx       ← Carbon dashboard
    CheckoutPage.tsx     ← Payment page
    ProfilePage.tsx      ← User profile
    LoginPage.tsx        ← Authentication
  stores/
    auth.ts              ← Zustand auth store
    cart.ts              ← Zustand cart store
  lib/
    api.ts               ← API client
    types.ts             ← TypeScript types
```

## Mobile-First Design

- Max-width: 390px (iPhone 14)
- Touch targets: min 44px
- Bottom navigation: Fixed position
- Card grid: 2-column on feed
- Responsive: Works on all screen sizes

## Test Credentials

```
Email: super@xetapay.test
Password: password
```

## Carbon Score Algorithm

```
Score = 100 - (net_co2_kg / total_co2_kg * 100)
```

**Score Levels:**
- 90-100: 🌱 Carbon Positive
- 70-89: ✅ Carbon Neutral
- 50-69: ⚠️ Reducing
- 0-49: ❌ High Emitter

## Shipping Calculator

Supported cities:
- Bangkok, Chiang Mai, Phuket, Khon Kaen, Rayong

Providers:
- FLASH, J&T, KERRY, NINJAVAN, DHL, EMS

## Future Enhancements

- Real image upload
- Real-time carbon calculations
- Carbon credit purchase flow
- Chat/messaging system
- Order tracking
- Seller verification
