import { NextResponse } from 'next/server'
import {
  fetchFromDailyGrocery,
  fetchFromFreshMart,
  fetchFromQuickShop,
  fetchFromAmazonFresh,
  fetchFromRelianceFresh,
  fetchFromBigBasket,
  fetchFromZepto,
  fetchFromBlinkit,
  fetchFromFlipkartSupermart,
  fetchFromSwigyInstamart,
  fetchFromJioInstamart
} from '../../../lib/mockStores'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const q = (url.searchParams.get('q') || '').trim()

  if (!q) {
    return NextResponse.json({ results: [] })
  }

  // Query all store adapters in parallel (11 stores total)
  const [freshMart, quickShop, daily, amazon, reliance, bigBasket, zepto, blinkit, flipkart, swiggy, jio] = await Promise.all([
    fetchFromFreshMart(q),
    fetchFromQuickShop(q),
    fetchFromDailyGrocery(q),
    fetchFromAmazonFresh(q),
    fetchFromRelianceFresh(q),
    fetchFromBigBasket(q),
    fetchFromZepto(q),
    fetchFromBlinkit(q),
    fetchFromFlipkartSupermart(q),
    fetchFromSwigyInstamart(q),
    fetchFromJioInstamart(q)
  ])

  // Combine all results and sort by price (lowest first)
  const results = [
    ...freshMart,
    ...quickShop,
    ...daily,
    ...amazon,
    ...reliance,
    ...bigBasket,
    ...zepto,
    ...blinkit,
    ...flipkart,
    ...swiggy,
    ...jio
  ].sort((x, y) => x.price - y.price)

  return NextResponse.json({ results })
}
