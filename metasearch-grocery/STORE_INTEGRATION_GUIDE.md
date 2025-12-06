# Store API Integration Guide

This document outlines how to integrate real grocery store APIs into MetaSearch Grocery.

## Currently Integrated Stores

### 1. Amazon Fresh (USA)
- **Location**: `src/lib/mockStores.ts` → `fetchFromAmazonFresh()`
- **API**: Amazon Fresh public product search
- **Status**: Demo/Mock data (fallback)
- **Real Integration**: Requires AWS SDK or official Amazon Fresh API credentials

**Setup for Production:**
```bash
npm install aws-sdk
# or use the official Amazon Selling Partner API
```

**Example Real Integration:**
```typescript
const fetchFromAmazonFresh = async (q: string) => {
  const params = {
    SearchTerm: q,
    Category: 'Amazon Fresh'
  };
  
  // Use AWS SDK to call Amazon Fresh API
  const results = await amazonApi.search(params);
  return results.map(product => ({
    id: product.asin,
    name: product.title,
    price: product.price,
    store: 'Amazon Fresh',
    image: product.image
  }));
};
```

**API Documentation**: https://developer.amazon.com/docs/selling-partner-api/

---

### 2. Reliance Fresh (India)
- **Location**: `src/lib/mockStores.ts` → `fetchFromRelianceFresh()`
- **API**: Reliance Fresh public product search
- **Status**: Demo/Mock data (fallback)
- **Real Integration**: Requires Reliance Fresh API key or web scraping

**Setup for Production:**
```bash
npm install axios cheerio  # for web scraping, if needed
```

**Example Real Integration:**
```typescript
const fetchFromRelianceFresh = async (q: string) => {
  const response = await fetch(
    `https://www.reliancefresh.com/api/v1/products/search`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RELIANCE_FRESH_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query: q })
    }
  );
  
  const data = await response.json();
  return data.products.map(product => ({
    id: product.id,
    name: product.title,
    price: product.price,
    store: 'Reliance Fresh',
    image: product.imageUrl
  }));
};
```

**API Documentation**: Contact Reliance Fresh developer support or check their official API portal.

---

## Adding More Stores

To add a new store (e.g., Walmart, Kroger, Instacart):

1. **Create adapter function** in `src/lib/mockStores.ts`:
```typescript
export const fetchFromWalmart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(`https://walmart-api.example.com/search?q=${q}`, {
      headers: { 'Authorization': `Bearer ${process.env.WALMART_API_KEY}` }
    });
    const data = await response.json();
    return data.items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      store: 'Walmart',
      image: item.image
    }));
  } catch (error) {
    console.log('Walmart API unavailable');
    return []; // return empty or mock data
  }
};
```

2. **Add to search aggregator** in `src/app/api/search/route.ts`:
```typescript
const [freshMart, quickShop, daily, amazon, reliance, walmart] = await Promise.all([
  fetchFromFreshMart(q),
  fetchFromQuickShop(q),
  fetchFromDailyGrocery(q),
  fetchFromAmazonFresh(q),
  fetchFromRelianceFresh(q),
  fetchFromWalmart(q)  // <- Add here
]);

const results = [...freshMart, ...quickShop, ...daily, ...amazon, ...reliance, ...walmart].sort(...)
```

3. **Add store colors** in `src/components/ProductCard.tsx`:
```typescript
const storeColors: Record<string, string> = {
  'FreshMart': 'from-green-400 to-green-600',
  'QuickShop': 'from-blue-400 to-blue-600',
  'DailyGrocery': 'from-orange-400 to-orange-600',
  'Amazon Fresh': 'from-yellow-400 to-orange-600',
  'Reliance Fresh': 'from-purple-400 to-purple-600',
  'Walmart': 'from-indigo-400 to-indigo-600'  // <- Add new store
};
```

---

## Environment Variables

Create a `.env.local` file in the project root to store API keys:

```env
AMAZON_FRESH_API_KEY=your_amazon_api_key_here
AMAZON_FRESH_REGION=us-east-1

RELIANCE_FRESH_API_KEY=your_reliance_api_key_here
RELIANCE_FRESH_BASE_URL=https://api.reliancefresh.com

WALMART_API_KEY=your_walmart_api_key_here

# Add more as needed
```

Then access in code:
```typescript
const apiKey = process.env.RELIANCE_FRESH_API_KEY;
```

---

## Current Mock Behavior

All store adapters currently return demo data with fallback graceful handling:
- If real API call fails → return mock data
- If query doesn't match → return empty array
- Prices are randomized slightly for demo purposes

**To test the app without real API keys**, simply search for:
- "Bananas"
- "Milk"
- "Apples"
- "Bread"

These will return results from all configured adapters (real or mock).

---

## Performance Notes

- All store queries run in **parallel** (not sequentially) for faster results
- Results are sorted by **price ascending** (cheapest first)
- Add caching layer (Redis) for production to avoid repeated API calls
- Consider rate limiting per store API

---

## Future Enhancements

- [ ] Add Instacart integration (USA)
- [ ] Add BigBasket integration (India)
- [ ] Add local farmer market APIs
- [ ] Product availability checker
- [ ] Delivery time estimates
- [ ] Loyalty points comparison
- [ ] Subscription service pricing
