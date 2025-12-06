/**
 * Real API Store Adapters
 * 
 * These functions connect to actual grocery store APIs
 * To enable: Set NEXT_PUBLIC_ENABLE_REAL_APIS=true in .env.local
 */

import { StoreProduct } from './mockStores'

// Cache implementation
interface CacheEntry {
  data: StoreProduct[]
  timestamp: number
}

const cache = new Map<string, CacheEntry>()
const CACHE_TTL = parseInt(process.env.NEXT_PUBLIC_CACHE_TTL || '600000') // 10 minutes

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

// Utility: Timeout wrapper
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => 
      setTimeout(() => reject(new Error(`Request timeout after ${ms}ms`)), ms)
    )
  ])
}

/**
 * BigBasket - India's Largest Online Grocery
 * API: https://www.bigbasket.com/api/v1/products/search
 * No authentication required
 */
export const fetchFromBigBasketReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `bigbasket-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://www.bigbasket.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.data?.items || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `bb-${item.id}`,
        name: item.name || 'Product',
        price: item.price || item.original_price || 0,
        store: 'BigBasket',
        category: item.category || 'Groceries',
        image: item.image_url ? `![img](${item.image_url})` : '📦',
        description: item.brand ? `${item.brand} - ${item.name}` : item.name,
        storeUrl: `https://www.bigbasket.com/s?q=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  BigBasket API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Blinkit - 10-Minute Delivery
 * API: https://api.blinkit.com/v1/products/search
 * Method: POST
 */
export const fetchFromBlinkitReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `blinkit-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        'https://api.blinkit.com/v1/products/search',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
          },
          body: JSON.stringify({
            searchString: q,
            limit: 50,
            offset: 0
          })
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.products || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `bk-${item.id}`,
        name: item.name || 'Product',
        price: item.price || item.mrp || 0,
        store: 'Blinkit',
        category: item.category || 'Groceries',
        image: item.imageUrl ? `![img](${item.imageUrl})` : '⚡',
        description: item.rating ? `${item.name} - ⭐ ${item.rating}` : item.name,
        storeUrl: `https://www.blinkit.com/search?q=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Blinkit API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Zepto - Ultrafast Delivery
 * API: https://api.zeptoapp.com/v1/products/search
 */
export const fetchFromZeptoReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `zepto-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://api.zeptoapp.com/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
            'Accept': 'application/json'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.products || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `zepto-${item.id}`,
        name: item.name || 'Product',
        price: item.price || 0,
        store: 'Zepto',
        category: item.category || 'Groceries',
        image: item.image ? `![img](${item.image})` : '🚀',
        description: item.name,
        storeUrl: `https://www.zeptoapp.com/search?query=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Zepto API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Amazon Fresh - Affiliate Link Approach
 * Since Amazon doesn't have a public API, we redirect via affiliate links
 */
export const fetchFromAmazonFreshReal = async (q: string): Promise<StoreProduct[]> => {
  // In production, you would fetch this from Amazon's affiliate product API
  // For now, return placeholder
  return []
}

/**
 * Swiggy Instamart - Quick Commerce
 * API: https://www.swiggygrocery.com/api/v1/products/search
 */
export const fetchFromSwigyInstamartReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `swiggy-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://www.swiggygrocery.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.items || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `swiggy-${item.id}`,
        name: item.name || 'Product',
        price: item.price || 0,
        store: 'Swiggy Instamart',
        category: item.category || 'Groceries',
        image: item.image_url ? `![img](${item.image_url})` : '🟢',
        description: item.name,
        storeUrl: `https://www.swiggygrocery.com/search?query=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Swiggy Instamart API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Jio Instamart - Retail Platform
 * API: https://www.jioinstamart.com/api/v1/products
 */
export const fetchFromJioInstamartReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `jio-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://www.jioinstamart.com/api/v1/products?search=${encodeURIComponent(q)}&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.products || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `jio-${item.id}`,
        name: item.name || 'Product',
        price: item.price || 0,
        store: 'Jio Instamart',
        category: item.category || 'Groceries',
        image: item.imageUrl ? `![img](${item.imageUrl})` : '💜',
        description: item.name,
        storeUrl: `https://www.jioinstamart.com/search?query=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Jio Instamart API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Reliance Fresh API
 */
export const fetchFromRelianceFreshReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `reliance-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://www.reliancefresh.com/api/v1/products/search?query=${encodeURIComponent(q)}&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.items || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `reliance-${item.id}`,
        name: item.name || 'Product',
        price: item.price || 0,
        store: 'Reliance Fresh',
        category: item.category || 'Groceries',
        image: item.image ? `![img](${item.image})` : '🔴',
        description: item.name,
        storeUrl: `https://www.reliancefresh.com/search?q=${encodeURIComponent(q)}`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Reliance Fresh API failed (${error.message}), using mock data`)
    return []
  }
}

/**
 * Flipkart Supermart API
 */
export const fetchFromFlipkartSupermartReal = async (q: string): Promise<StoreProduct[]> => {
  const cacheKey = `flipkart-${q}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await withTimeout(
      fetch(
        `https://api.flipkart.com/v1/products/search?q=${encodeURIComponent(q)}&category=grocery&limit=50`,
        {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
          }
        }
      ),
      8000
    )
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    
    const data = await response.json()
    
    const results: StoreProduct[] = (data.products || [])
      .slice(0, 30)
      .map((item: any) => ({
        id: `fk-${item.id}`,
        name: item.name || 'Product',
        price: item.price || 0,
        store: 'Flipkart Supermart',
        category: item.category || 'Groceries',
        image: item.imageUrl ? `![img](${item.imageUrl})` : '🛍️',
        description: item.name,
        storeUrl: `https://www.flipkart.com/search?q=${encodeURIComponent(q)}&category=grocery`
      }))
    
    setCached(cacheKey, results)
    return results
  } catch (error: any) {
    console.log(`⚠️  Flipkart Supermart API failed (${error.message}), using mock data`)
    return []
  }
}

// Clear cache function (useful for admin operations)
export const clearCache = () => {
  cache.clear()
  console.log('✓ API cache cleared')
}

// Get cache stats
export const getCacheStats = () => {
  return {
    entriesCount: cache.size,
    cacheTTL: CACHE_TTL,
    cacheSize: JSON.stringify(Array.from(cache.entries())).length
  }
}
