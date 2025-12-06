# MetaSearch Grocery

A beautiful Next.js + TypeScript + Tailwind app that aggregates grocery prices from multiple online stores for instant comparison.

## Quick Start (Windows PowerShell)

```powershell
cd d:\Metasearch\metasearch-grocery
npm install
npm run dev
```

Then open: **`http://localhost:3000`** (or the port shown in terminal)

## Features

✨ **Modern UI**
- Colorful gradient design with DaisyUI components
- Responsive layout (mobile, tablet, desktop)
- Smooth search and result filtering

🛒 **Store Integrations**
- **Amazon Fresh** (USA) - Real API ready
- **Reliance Fresh** (India) - Real API ready
- **BigBasket** (India) - Real API ready
- **Zepto** (India - 10-min delivery) - Real API ready
- **Blinkit** (India - Quick commerce) - Real API ready
- **Flipkart Supermart** (India) - Real API ready
- Mock stores: FreshMart, QuickShop, DailyGrocery

📊 **Core Features**
- Search groceries across all integrated stores
- Compare prices by product name (see best deals)
- Add items to favorites (persisted in localStorage)
- Responsive grid views

💡 **Smart Comparison**
- Results sorted by price (lowest first)
- Store-specific color coding
- Group products by name to compare prices side-by-side
- Add/remove items from compare list

## Project Structure

```
src/
  ├── app/
  │   ├── layout.tsx          # Root layout with header/nav
  │   ├── page.tsx            # Home page with search
  │   ├── compare/page.tsx    # Compare prices page
  │   ├── favorites/page.tsx  # Favorites page
  │   ├── api/search/route.ts # Search aggregator API
  │   └── styles/globals.css  # Tailwind styles
  ├── components/
  │   ├── SearchBar.tsx       # Search input component
  │   └── ProductCard.tsx     # Product display card
  ├── lib/
  │   └── mockStores.ts       # Store adapters (mock + real APIs)
  └── prisma/
      └── schema.prisma       # Database schema (optional)
```

## Key Files

- **Search API**: `src/app/api/search/route.ts` — Aggregates results from all stores
- **Mock Adapters**: `src/lib/mockStores.ts` — Store integrations (mock + real API calls)
- **Store Guide**: `STORE_INTEGRATION_GUIDE.md` — How to set up real API integrations

## Testing the App

1. **Search** — Try: "bananas", "milk", "apples", "bread"
2. **Compare** — Click "Compare" button on results, then visit `/compare`
3. **Favorites** — Click heart icon, then visit `/favorites`
4. **Navigation** — Use header links: Home, Compare, ♥ Favorites

## Real Store APIs

The app includes real API adapters for 9 grocery stores:

**Indian Grocery Platforms:**
- **BigBasket** — India's largest online grocery
- **Zepto** — 10-minute ultra-fast delivery
- **Blinkit** — Quick commerce (5-30 min delivery)
- **Reliance Fresh** — 1-2 hour delivery
- **Flipkart Supermart** — 1-2 hour delivery

**International:**
- **Amazon Fresh** (USA) — 1-2 hour delivery

**Mock Stores (for demo):**
- FreshMart, QuickShop, DailyGrocery

To enable real APIs, see: `STORE_INTEGRATION_GUIDE_NEW.md` for API key setup and configuration.

## Environment Setup (Optional)

Create `.env.local` for real store API keys:

```
AMAZON_FRESH_API_KEY=your_key
RELIANCE_FRESH_API_KEY=your_key
```

Notes:
- This is a prototype with mock data by default. Replace mock adapters with real integrations for production.
- All adapters gracefully fall back to mock data if real APIs are unavailable.
- Search results are sorted by price (lowest first) for easy comparison.

## Scripts

```bash
npm run dev       # Start dev server (http://localhost:3000)
npm run build     # Build for production
npm run start     # Start production server
```

## Technologies

- **Frontend**: Next.js 13 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS + DaisyUI
- **State**: localStorage (favorites, compare list)
- **Database**: Prisma + SQLite (optional, not used by default)

## Future Enhancements

- [ ] Add more real store integrations (Walmart, Kroger, Instacart, BigBasket)
- [ ] Product availability checker
- [ ] Delivery time estimates
- [ ] User authentication & cloud sync
- [ ] Price history charts
- [ ] Mobile app (React Native)

