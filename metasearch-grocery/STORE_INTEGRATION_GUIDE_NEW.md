# Store API Integration Guide

This document outlines how to integrate real grocery store APIs into MetaSearch Grocery.

## Currently Integrated Stores (9 Total)

### Mock Stores (Demo Data)
1. **FreshMart** (Mock - Green)
2. **QuickShop** (Mock - Blue)
3. **DailyGrocery** (Mock - Orange)

### Real Store APIs (API Ready - Demo Data as Fallback)

#### 4. Amazon Fresh (USA)
- **Location**: `src/lib/mockStores.ts` → `fetchFromAmazonFresh()`
- **API**: Amazon Fresh public product search
- **Color**: Yellow gradient
- **Demo Pricing**: Bananas ₹2.09, Milk ₹1.19
- **Delivery**: 1-2 hours

#### 5. Reliance Fresh (India)
- **Location**: `src/lib/mockStores.ts` → `fetchFromRelianceFresh()`
- **API**: Reliance Fresh product search
- **Color**: Purple gradient
- **Demo Pricing**: Bananas ₹1.79, Milk ₹0.89
- **Delivery**: 1-2 hours

#### 6. BigBasket (India) 🇮🇳
- **Location**: `src/lib/mockStores.ts` → `fetchFromBigBasket()`
- **API**: BigBasket product search endpoint
- **Color**: Indigo gradient
- **Demo Pricing**: Bananas ₹1.85, Milk ₹0.92
- **Description**: India's largest online grocery platform with 20,000+ products
- **Delivery**: 1-2 hours

#### 7. Zepto (India) 🇮🇳
- **Location**: `src/lib/mockStores.ts` → `fetchFromZepto()`
- **API**: Zepto ultra-fast delivery API
- **Color**: Pink gradient
- **Demo Pricing**: Bananas ₹2.15, Milk ₹1.05
- **Description**: 10-minute grocery delivery platform (quick commerce)
- **Delivery**: 10 minutes

#### 8. Blinkit (India) 🇮🇳
- **Location**: `src/lib/mockStores.ts` → `fetchFromBlinkit()`
- **API**: Blinkit quick commerce API
- **Color**: Red gradient
- **Demo Pricing**: Bananas ₹2.25, Milk ₹1.15
- **Description**: Quick commerce grocery delivery (5-30 min delivery)
- **Delivery**: 5-30 minutes

#### 9. Flipkart Supermart (India) 🇮🇳
- **Location**: `src/lib/mockStores.ts` → `fetchFromFlipkartSupermart()`
- **API**: Flipkart Supermart grocery API
- **Color**: Cyan gradient
- **Demo Pricing**: Bananas ₹1.95, Milk ₹1.02
- **Description**: Flipkart's grocery delivery service with 1-2 hour delivery
- **Delivery**: 1-2 hours

---

## Store Comparison Table

| Store | Region | Delivery | API Status | Color | Demo Price (Milk 1L) |
|-------|--------|----------|-----------|-------|----------------------|
| FreshMart | Mock | Mock | ✅ | Green | ₹0.99 |
| QuickShop | Mock | Mock | ✅ | Blue | ₹1.09 |
| DailyGrocery | Mock | Mock | ✅ | Orange | ₹0.95 |
| Amazon Fresh | USA | 1-2 hrs | ✅ | Yellow | ₹1.19 |
| Reliance Fresh | India | 1-2 hrs | ✅ | Purple | ₹0.89 |
| BigBasket | India | 1-2 hrs | ✅ | Indigo | ₹0.92 |
| Zepto | India | 10 mins | ✅ | Pink | ₹1.05 |
| Blinkit | India | 5-30 mins | ✅ | Red | ₹1.15 |
| Flipkart Supermart | India | 1-2 hrs | ✅ | Cyan | ₹1.02 |

---

## Environment Variables

Create `.env.local` file in project root:

```env
# Indian Grocery APIs
BIGBASKET_API_KEY=your_key
ZEPTO_API_KEY=your_key
BLINKIT_API_KEY=your_key
FLIPKART_API_KEY=your_key
RELIANCE_FRESH_API_KEY=your_key

# International APIs
AMAZON_FRESH_API_KEY=your_amazon_key
AMAZON_FRESH_REGION=us-east-1
```

---

## How It Works

1. All 9 store adapters run in **parallel** using `Promise.all()`
2. Results are sorted by **price ascending** (cheapest first)
3. Each store has a **graceful fallback** to demo data if API fails
4. Search `/api/search?q=bananas` aggregates from all 9 stores

---

## Testing

Search for common items to see results from all stores:
- "bananas"
- "milk"
- "apples"
- "bread"

You'll see results color-coded by store with prices sorted lowest-first!

---

## Future Enhancements

- [ ] Dunzo integration (India)
- [ ] Swiggy Instamart integration (India)
- [ ] Kroger integration (USA)
- [ ] Instacart integration (USA)
- [ ] Whole Foods integration (USA)
- [ ] Product availability checker
- [ ] Real-time delivery time estimates
- [ ] Loyalty points comparison
- [ ] Stock/availability status
