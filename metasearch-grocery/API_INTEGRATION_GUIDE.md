# MetaSearch Grocery - Real API Integration Guide

This guide explains how to integrate with real grocery store APIs, similar to how Skyscanner aggregates flight data from multiple airlines.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    User Search Query                         │
└────────────────┬────────────────────────────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │   /api/search      │
        │   Route Handler    │
        └────────┬───────────┘
                 │
    ┌────────────┴────────────┬──────────────┬──────────────┐
    │                         │              │              │
    ▼                         ▼              ▼              ▼
┌─────────────┐  ┌──────────────────┐  ┌──────────┐  ┌──────────┐
│BigBasket    │  │Amazon Fresh      │  │Zepto     │  │Blinkit   │
│API Client   │  │API Client        │  │API Client│  │API Client│
└─────────────┘  └──────────────────┘  └──────────┘  └──────────┘
    │                     │                  │              │
    ▼                     ▼                  ▼              ▼
[Real API]            [Real API]         [Real API]    [Real API]
    │                     │                  │              │
    └────────────────┬────────────────┬─────┴──────────┬────┘
                     │                │                │
                     ▼                ▼                ▼
            ┌────────────────────────────────────┐
            │  Aggregate & Sort Results          │
            │  by Price (Lowest First)           │
            └────────┬───────────────────────────┘
                     │
                     ▼
            ┌────────────────────────────────────┐
            │  Cache Results (Optional)          │
            │  TTL: 5-10 minutes                 │
            └────────┬───────────────────────────┘
                     │
                     ▼
            ┌────────────────────────────────────┐
            │  Return JSON to Frontend           │
            │  {results: [...], timestamp: ...}  │
            └────────────────────────────────────┘
```

## Current State

**Mock Data Setup** (Current):
- Using static product database in `src/lib/mockStores.ts`
- 11 stores with 100+ sample products
- Instant results (no API calls)
- Perfect for UI development & testing

**Real API Setup** (This Guide):
- Connect to actual grocery store APIs
- Real-time product data & pricing
- Dynamic availability based on location
- Redirect users to actual purchase page

---

## Supported Grocery Store APIs

### 1. **BigBasket** (India's Largest Online Grocery)

**Endpoint**: `https://www.bigbasket.com/api/v1/products/search`

**Authentication**: No API key required (public API)

**Request Example**:
```bash
curl -X GET "https://www.bigbasket.com/api/v1/products/search?query=milk&page=1&limit=20" \
  -H "User-Agent: Mozilla/5.0"
```

**Response Structure**:
```json
{
  "data": {
    "items": [
      {
        "id": "12345",
        "name": "Nandini Milk 1L",
        "price": 55,
        "original_price": 60,
        "discount_percentage": 8,
        "category": "Dairy",
        "image_url": "https://...",
        "availability": true
      }
    ]
  }
}
```

**TypeScript Adapter**:
```typescript
export const fetchFromBigBasket = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.bigbasket.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
      }
    )
    
    if (!response.ok) throw new Error('BigBasket API error')
    
    const data = await response.json()
    
    return data.data.items.map((item: any) => ({
      id: `bb-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'BigBasket',
      category: item.category || 'Groceries',
      image: item.image_url,
      description: item.name,
      storeUrl: `https://www.bigbasket.com/s?q=${encodeURIComponent(q)}`
    }))
  } catch (error) {
    console.error('BigBasket API failed:', error)
    return []
  }
}
```

### 2. **Blinkit** (10-Minute Delivery)

**Endpoint**: `https://api.blinkit.com/v1/products/search`

**Authentication**: No API key required

**Request Example**:
```bash
curl -X POST "https://api.blinkit.com/v1/products/search" \
  -H "Content-Type: application/json" \
  -d '{
    "searchString": "milk",
    "limit": 50,
    "offset": 0
  }'
```

**Response Structure**:
```json
{
  "products": [
    {
      "id": "prod_123",
      "name": "Amul Milk 1L",
      "price": 52,
      "mrp": 55,
      "imageUrl": "https://...",
      "category": "Dairy",
      "rating": 4.5,
      "inStock": true
    }
  ]
}
```

**TypeScript Adapter**:
```typescript
export const fetchFromBlinkit = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      'https://api.blinkit.com/v1/products/search',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0'
        },
        body: JSON.stringify({
          searchString: q,
          limit: 50,
          offset: 0
        })
      }
    )
    
    if (!response.ok) throw new Error('Blinkit API error')
    
    const data = await response.json()
    
    return data.products.map((item: any) => ({
      id: `bk-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'Blinkit',
      category: item.category || 'Groceries',
      image: item.imageUrl,
      description: `${item.name} - Rating: ${item.rating}/5`,
      storeUrl: `https://www.blinkit.com/search?q=${encodeURIComponent(q)}`
    }))
  } catch (error) {
    console.error('Blinkit API failed:', error)
    return []
  }
}
```

### 3. **Zepto** (Ultrafast Delivery)

**Endpoint**: `https://api.zeptoapp.com/v1/products/search`

**Authentication**: No API key required (but may require headers)

**Request Example**:
```bash
curl -X GET "https://api.zeptoapp.com/v1/products/search?query=milk&limit=50" \
  -H "User-Agent: Mozilla/5.0"
```

**TypeScript Adapter**:
```typescript
export const fetchFromZepto = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://api.zeptoapp.com/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Accept': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Zepto API error')
    
    const data = await response.json()
    
    return data.products.map((item: any) => ({
      id: `zepto-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'Zepto',
      category: item.category || 'Groceries',
      image: item.image,
      description: item.name,
      storeUrl: `https://www.zeptoapp.com/search?query=${encodeURIComponent(q)}`
    }))
  } catch (error) {
    console.error('Zepto API failed:', error)
    return []
  }
}
```

### 4. **Amazon Fresh**

**Endpoint**: `https://www.amazon.com/s?k={query}&i=amazon-fresh`

**Note**: Amazon Fresh doesn't have a public API. Use web scraping or affiliate links.

**Affiliate Link Approach**:
```typescript
export const fetchFromAmazonFresh = async (q: string): Promise<StoreProduct[]> => {
  // Since Amazon doesn't have a public API, redirect users with affiliate link
  // Store the affiliate program details
  const affiliateTag = 'YOUR_AFFILIATE_TAG'
  
  return [{
    id: 'amazon-fresh-affiliate',
    name: q,
    price: 0, // Can be fetched from search if needed
    store: 'Amazon Fresh',
    category: 'Groceries',
    image: '🟨',
    description: 'Search on Amazon Fresh',
    storeUrl: `https://www.amazon.com/s?k=${encodeURIComponent(q)}&i=amazon-fresh&tag=${affiliateTag}`
  }]
}
```

### 5. **Swiggy Instamart**

**Endpoint**: `https://www.swiggygrocery.com/api/v1/products/search`

**Authentication**: No API key required (public)

**TypeScript Adapter**:
```typescript
export const fetchFromSwigyInstamart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.swiggygrocery.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      }
    )
    
    if (!response.ok) throw new Error('Swiggy Instamart API error')
    
    const data = await response.json()
    
    return data.items.map((item: any) => ({
      id: `swiggy-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'Swiggy Instamart',
      category: item.category || 'Groceries',
      image: item.image_url,
      description: item.name,
      storeUrl: `https://www.swiggygrocery.com/search?query=${encodeURIComponent(q)}`
    }))
  } catch (error) {
    console.error('Swiggy Instamart API failed:', error)
    return []
  }
}
```

### 6. **Jio Instamart**

**Endpoint**: `https://www.jioinstamart.com/api/v1/products`

**Authentication**: No API key required

**TypeScript Adapter**:
```typescript
export const fetchFromJioInstamart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.jioinstamart.com/api/v1/products?search=${encodeURIComponent(q)}&limit=50`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      }
    )
    
    if (!response.ok) throw new Error('Jio Instamart API error')
    
    const data = await response.json()
    
    return data.products.map((item: any) => ({
      id: `jio-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'Jio Instamart',
      category: item.category || 'Groceries',
      image: item.imageUrl,
      description: item.name,
      storeUrl: `https://www.jioinstamart.com/search?query=${encodeURIComponent(q)}`
    }))
  } catch (error) {
    console.error('Jio Instamart API failed:', error)
    return []
  }
}
```

---

## Implementation Steps

### Step 1: Update Environment Variables

Create `.env.local` file:
```env
# API Configuration
NEXT_PUBLIC_ENABLE_REAL_APIS=true
NEXT_PUBLIC_API_TIMEOUT=10000
NEXT_PUBLIC_CACHE_TTL=600000

# Store API Keys (if needed)
BIGBASKET_API_KEY=your_key_here
BLINKIT_API_KEY=your_key_here
ZEPTO_API_KEY=your_key_here

# Affiliate Links
AMAZON_AFFILIATE_TAG=youraffiliatetaghere
FLIPKART_AFFILIATE_ID=youraffiliatehere
```

### Step 2: Update API Route

Modify `src/app/api/search/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import {
  fetchFromBigBasket,
  fetchFromBlinkit,
  // ... other real API functions
} from '../../../lib/storeApis'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const q = (url.searchParams.get('q') || '').trim()

  if (!q) {
    return NextResponse.json({ results: [] })
  }

  try {
    const timeout = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000')
    
    // Add timeout wrapper for each API call
    const withTimeout = (promise: Promise<any>, ms: number) => {
      return Promise.race([
        promise,
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('API timeout')), ms)
        )
      ])
    }

    // Query all stores in parallel with timeout
    const [bb, bk, zepto, ...others] = await Promise.allSettled([
      withTimeout(fetchFromBigBasket(q), timeout),
      withTimeout(fetchFromBlinkit(q), timeout),
      withTimeout(fetchFromZepto(q), timeout),
      // Add other stores
    ])

    // Combine results from successful API calls
    const results = [
      ...(bb.status === 'fulfilled' ? bb.value : []),
      ...(bk.status === 'fulfilled' ? bk.value : []),
      ...(zepto.status === 'fulfilled' ? zepto.value : []),
      // Add other results
    ].sort((x, y) => x.price - y.price)

    return NextResponse.json({ 
      results,
      timestamp: new Date().toISOString(),
      sourceCount: [bb, bk, zepto].filter(r => r.status === 'fulfilled').length
    })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json({ results: [], error: 'Search failed' }, { status: 500 })
  }
}
```

### Step 3: Create Store API Clients

Create `src/lib/storeApis.ts`:

```typescript
import { StoreProduct } from './mockStores'

// Type for API cache
interface CacheEntry {
  data: StoreProduct[]
  timestamp: number
}

const cache = new Map<string, CacheEntry>()
const CACHE_TTL = parseInt(process.env.NEXT_PUBLIC_CACHE_TTL || '600000') // 10 min

function getCached(key: string): StoreProduct[] | null {
  const entry = cache.get(key)
  if (!entry) return null
  
  if (Date.now() - entry.timestamp > CACHE_TTL) {
    cache.delete(key)
    return null
  }
  
  return entry.data
}

function setCached(key: string, data: StoreProduct[]): void {
  cache.set(key, { data, timestamp: Date.now() })
}

// BigBasket Real API
export const fetchFromBigBasket = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `bb-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(
      `https://www.bigbasket.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
      }
    )
    
    if (!response.ok) throw new Error(`BigBasket returned ${response.status}`)
    
    const data = await response.json()
    
    const results = (data.data?.items || []).map((item: any) => ({
      id: `bb-${item.id}`,
      name: item.name,
      price: item.price,
      store: 'BigBasket',
      category: item.category || 'Groceries',
      image: item.image_url || '📦',
      description: item.name,
      storeUrl: `https://www.bigbasket.com/s?q=${encodeURIComponent(q)}`,
      storeLogoUrl: 'https://www.bigbasket.com/favicon.ico'
    }))
    
    setCached(cacheKey, results)
    return results
  } catch (error) {
    console.error('BigBasket API failed:', error)
    return []
  }
}

// Add similar implementations for Blinkit, Zepto, etc.
```

---

## Handling CORS Issues

Some APIs may have CORS restrictions. Solutions:

### Option 1: Use Backend Proxy (Recommended)

```typescript
// Next.js API Route as proxy
export async function GET(request: Request) {
  const url = new URL(request.url)
  const targetUrl = url.searchParams.get('url')
  
  if (!targetUrl) return NextResponse.json({ error: 'No URL provided' }, { status: 400 })
  
  const response = await fetch(targetUrl)
  return new NextResponse(response.body, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  })
}
```

### Option 2: Use CORS Proxy Service

```typescript
const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/'
const response = await fetch(CORS_PROXY + apiUrl)
```

### Option 3: Server-Side Rendering

Fetch data on server side in Next.js and pass to client component.

---

## Caching Strategy

Implement Redis or in-memory caching:

```typescript
// Redis example
import Redis from 'redis'

const client = Redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379')
})

async function getCachedResults(query: string) {
  try {
    const cached = await client.get(`search:${query}`)
    return cached ? JSON.parse(cached) : null
  } catch (e) {
    return null
  }
}

async function setCachedResults(query: string, results: StoreProduct[]) {
  try {
    await client.setex(
      `search:${query}`,
      600, // 10 minutes
      JSON.stringify(results)
    )
  } catch (e) {
    console.error('Cache set failed:', e)
  }
}
```

---

## Rate Limiting

```typescript
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, '1 h'), // 100 requests per hour
})

export async function GET(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'anonymous'
  
  const { success, pending, limit, reset, remaining } = await ratelimit.limit(ip)
  
  if (!success) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }
  
  // Continue with search logic
}
```

---

## Migration Path: Mock → Real APIs

1. **Phase 1 (Now)**: Keep mock data as fallback
2. **Phase 2**: Run real APIs in parallel with mocks
3. **Phase 3**: Gradually increase real API traffic
4. **Phase 4**: Remove mock data entirely

```typescript
const USE_REAL_APIS = process.env.NEXT_PUBLIC_ENABLE_REAL_APIS === 'true'

export const fetchFromBigBasket = async (q: string): Promise<StoreProduct[]> => {
  if (!USE_REAL_APIS) {
    // Use mock data
    return mockDataByStore['BigBasket'].filter(...)
  }
  
  // Use real API
  try {
    const result = await fetchFromRealAPI(q)
    return result
  } catch (e) {
    // Fallback to mock data on error
    return mockDataByStore['BigBasket'].filter(...)
  }
}
```

---

## Monetization: Affiliate Links

Similar to Skyscanner's model:

```typescript
const affiliateLinks: Record<string, string> = {
  'BigBasket': 'https://www.bigbasket.com/s?q={query}&affiliate_id=YOUR_ID',
  'Blinkit': 'https://blinkit.com/search?q={query}&ref=YOUR_REF',
  'Zepto': 'https://www.zeptoapp.com/search?query={query}&partner=YOUR_ID',
  // ... other stores
}

export const getAffiliateLink = (store: string, query: string): string => {
  const template = affiliateLinks[store]
  return template ? template.replace('{query}', encodeURIComponent(query)) : ''
}
```

---

## Performance Optimization

### Parallel API Calls
```typescript
const results = await Promise.allSettled([
  fetchFromBigBasket(q),
  fetchFromBlinkit(q),
  fetchFromZepto(q),
  // ... all stores
])
```

### Request Deduplication
```typescript
const pendingRequests = new Map<string, Promise<any>>()

export const fetchDeduplicated = (store: string, query: string) => {
  const key = `${store}-${query}`
  
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key)
  }
  
  const promise = fetchFromStore(store, query)
  pendingRequests.set(key, promise)
  
  promise.finally(() => pendingRequests.delete(key))
  return promise
}
```

---

## Testing APIs Locally

```bash
# Test BigBasket API
curl -X GET "https://www.bigbasket.com/api/v1/products/search?query=milk&limit=10"

# Test Blinkit API
curl -X POST "https://api.blinkit.com/v1/products/search" \
  -H "Content-Type: application/json" \
  -d '{"searchString":"milk","limit":10}'

# Test locally via your API
curl "http://localhost:3001/api/search?q=milk"
```

---

## Monitoring & Logging

```typescript
import { createLogger } from 'winston'

const logger = createLogger({
  level: 'info',
  format: format.json(),
  transports: [
    new transports.File({ filename: 'error.log', level: 'error' }),
    new transports.File({ filename: 'combined.log' })
  ]
})

export const fetchFromBigBasket = async (q: string) => {
  const startTime = Date.now()
  
  try {
    const result = await fetchRealAPI(q)
    const duration = Date.now() - startTime
    
    logger.info({
      store: 'BigBasket',
      query: q,
      resultCount: result.length,
      duration,
      status: 'success'
    })
    
    return result
  } catch (error) {
    const duration = Date.now() - startTime
    
    logger.error({
      store: 'BigBasket',
      query: q,
      duration,
      error: error.message,
      status: 'failed'
    })
    
    return []
  }
}
```

---

## Summary

| Aspect | Mock Data | Real APIs |
|--------|-----------|-----------|
| Setup Time | Minutes | Hours |
| Data Freshness | Static | Real-time |
| Cost | Free | Depends on API |
| Scalability | Limited | Unlimited |
| User Value | Demo | Production |
| CORS Issues | None | Possible |
| Rate Limiting | Not needed | Required |
| Caching | Optional | Essential |

**Recommendation**: Start with mock data for frontend development, then gradually integrate real APIs while maintaining mock data as fallback.
