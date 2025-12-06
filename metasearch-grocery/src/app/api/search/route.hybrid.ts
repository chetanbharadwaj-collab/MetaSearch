/**
 * Search API Route - Hybrid Mode
 * 
 * This route supports both mock data (for development) and real APIs (for production)
 * 
 * Configuration:
 * - NEXT_PUBLIC_ENABLE_REAL_APIS=false → Uses mock data
 * - NEXT_PUBLIC_ENABLE_REAL_APIS=true  → Uses real store APIs with mock fallback
 */

import { NextResponse } from 'next/server'
import { StoreProduct,
  fetchFromFreshMart,
  fetchFromQuickShop,
  fetchFromDailyGrocery,
  fetchFromAmazonFresh,
  fetchFromRelianceFresh,
  fetchFromBigBasket,
  fetchFromZepto,
  fetchFromBlinkit,
  fetchFromFlipkartSupermart,
  fetchFromSwigyInstamart,
  fetchFromJioInstamart
} from '../../../lib/mockStores'
import {
  fetchFromBigBasketReal,
  fetchFromBlinkitReal,
  fetchFromZeptoReal,
  fetchFromRelianceFreshReal,
  fetchFromFlipkartSupermartReal,
  fetchFromSwigyInstamartReal,
  fetchFromJioInstamartReal
} from '../../../lib/storeApis'

const ENABLE_REAL_APIS = process.env.NEXT_PUBLIC_ENABLE_REAL_APIS === 'true'
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '8000')

// Timeout wrapper
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => 
      setTimeout(() => reject(new Error('API timeout')), ms)
    )
  ])
}

// Adapter that switches between mock and real APIs
const getStoreAdapter = (store: string, useReal: boolean): ((q: string) => Promise<StoreProduct[]>) => {
  const adapters: Record<string, { mock: (q: string) => Promise<StoreProduct[]>; real: (q: string) => Promise<StoreProduct[]> }> = {
    'BigBasket': { mock: fetchFromBigBasket, real: fetchFromBigBasketReal },
    'Blinkit': { mock: fetchFromBlinkit, real: fetchFromBlinkitReal },
    'Zepto': { mock: fetchFromZepto, real: fetchFromZeptoReal },
    'Reliance Fresh': { mock: fetchFromRelianceFresh, real: fetchFromRelianceFreshReal },
    'Flipkart Supermart': { mock: fetchFromFlipkartSupermart, real: fetchFromFlipkartSupermartReal },
    'Swiggy Instamart': { mock: fetchFromSwigyInstamart, real: fetchFromSwigyInstamartReal },
    'Jio Instamart': { mock: fetchFromJioInstamart, real: fetchFromJioInstamartReal },
  }
  
  const adapter = adapters[store]
  if (!adapter) return fetchFromFreshMart
  return useReal ? adapter.real : adapter.mock
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const q = (url.searchParams.get('q') || '').trim()

  if (!q) {
    return NextResponse.json({ results: [], timestamp: new Date().toISOString() })
  }

  try {
    // Prepare fetch functions
    const fetchers = [
      { name: 'FreshMart', fn: fetchFromFreshMart },
      { name: 'QuickShop', fn: fetchFromQuickShop },
      { name: 'DailyGrocery', fn: fetchFromDailyGrocery },
      { name: 'Amazon Fresh', fn: fetchFromAmazonFresh },
      { name: 'Reliance Fresh', fn: getStoreAdapter('Reliance Fresh', ENABLE_REAL_APIS) },
      { name: 'BigBasket', fn: getStoreAdapter('BigBasket', ENABLE_REAL_APIS) },
      { name: 'Zepto', fn: getStoreAdapter('Zepto', ENABLE_REAL_APIS) },
      { name: 'Blinkit', fn: getStoreAdapter('Blinkit', ENABLE_REAL_APIS) },
      { name: 'Flipkart Supermart', fn: getStoreAdapter('Flipkart Supermart', ENABLE_REAL_APIS) },
      { name: 'Swiggy Instamart', fn: getStoreAdapter('Swiggy Instamart', ENABLE_REAL_APIS) },
      { name: 'Jio Instamart', fn: getStoreAdapter('Jio Instamart', ENABLE_REAL_APIS) },
    ]

    // Execute all API calls in parallel with timeout and graceful fallback
    const results = await Promise.allSettled(
      fetchers.map(({ name, fn }) => 
        withTimeout(fn(q), API_TIMEOUT)
          .catch(error => {
            console.warn(`⚠️ ${name} API failed:`, error.message)
            return []
          })
      )
    )

    // Combine results from all successful API calls
    const combinedResults = results
      .map((result, idx) => {
        if (result.status === 'fulfilled') {
          return (result.value as StoreProduct[]) || []
        } else {
          console.warn(`❌ ${fetchers[idx].name} request rejected:`, result.reason)
          return []
        }
      })
      .flat()

    // Sort by price (lowest first)
    const sortedResults = (combinedResults as StoreProduct[]).sort((a, b) => a.price - b.price)

    // Get unique stores count
    const uniqueStores = new Set((sortedResults as StoreProduct[]).map(r => r.store)).size

    return NextResponse.json({
      results: sortedResults,
      timestamp: new Date().toISOString(),
      totalResults: sortedResults.length,
      uniqueStores,
      apiMode: ENABLE_REAL_APIS ? 'REAL' : 'MOCK',
      successfulStores: results.filter(r => r.status === 'fulfilled').length,
      failedStores: results.filter(r => r.status === 'rejected').length
    })
  } catch (error: any) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { 
        results: [], 
        error: 'Search failed',
        message: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}
