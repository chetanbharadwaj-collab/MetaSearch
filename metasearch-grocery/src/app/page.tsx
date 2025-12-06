'use client'
import React, { useState } from 'react'
import SearchBar from '../components/SearchBar'
import ProductCard from '../components/ProductCard'
import StoreLogo from '../components/StoreLogo'
import { StoreProduct, storeInfo } from '../lib/mockStores'

const getStoreInfo = (store: string) => storeInfo[store] || { color: 'from-purple-400 to-purple-600', textColor: 'text-white', badge: '📦' }

export default function HomePage() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState<StoreProduct[]>([])
  const [loading, setLoading] = useState(false)

  const doSearch = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const json = await res.json()
      setResults(json.results || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  // Get all unique stores for display
  const allStores = [
    'FreshMart', 'QuickShop', 'DailyGrocery', 'Amazon Fresh', 'Reliance Fresh',
    'BigBasket', 'Zepto', 'Blinkit', 'Flipkart Supermart', 'Swiggy Instamart', 'Jio Instamart'
  ]

  return (
    <div className="w-full">
      {/* Hero Section - Premium Design */}
      <div className="relative max-w-6xl mx-auto mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20"></div>
        <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white rounded-3xl shadow-2xl p-8 md:p-16 text-center border border-white/10 backdrop-blur-sm">
          <div className="inline-block mb-4 px-4 py-1 bg-white/10 rounded-full text-sm font-semibold border border-white/20">
            ✨ Smart Grocery Comparison
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">Save Money on<br/>Every Grocery Purchase</h1>
          <p className="text-lg md:text-xl opacity-95 mb-8 max-w-3xl mx-auto leading-relaxed">Compare prices across 11+ online grocery stores in seconds. Find the best deals instantly and save ₹100-500 every month!</p>
          <div className="flex items-center justify-center gap-2 md:gap-3 flex-wrap">
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🍎</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🥕</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🥗</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🍊</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🥬</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🥛</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🧅</span>
            <span className="text-3xl md:text-4xl transform hover:scale-110 transition-transform">🍌</span>
          </div>
        </div>
      </div>

      {/* Search Section - Premium Card */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900">🔍 Search Products</h2>
          <p className="text-gray-600 mb-6 text-sm">Type any grocery item to find best prices across all stores</p>
          <SearchBar value={q} onChange={setQ} onSearch={doSearch} />
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-4xl mx-auto">
        {loading && (
          <div className="flex justify-center mb-6">
            <span className="loading loading-spinner loading-lg text-blue-600"></span>
          </div>
        )}

        {!loading && results.length === 0 && q && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-xl p-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🔍</div>
              <div>
                <h4 className="font-semibold text-blue-900">No Products Found</h4>
                <p className="text-blue-700 text-sm">Try searching for different items like bananas, milk, bread, or other groceries.</p>
              </div>
            </div>
          </div>
        )}

        {!loading && results.length === 0 && !q && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:bg-gradient-to-br hover:from-amber-50 hover:to-orange-50 cursor-pointer">
              <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform">🔍</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Search</h3>
              <p className="text-gray-600 text-sm">Start by searching for any grocery item</p>
            </div>
            <div className="group bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 cursor-pointer">
              <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform">📊</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Compare</h3>
              <p className="text-gray-600 text-sm">See prices from multiple stores instantly</p>
            </div>
            <div className="group bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 cursor-pointer">
              <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform">💰</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Save Money</h3>
              <p className="text-gray-600 text-sm">Find best deals and save ₹100-500/month</p>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div>
            <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-l-4 border-blue-600 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Found {results.length} results</h3>
                  <p className="text-sm text-gray-600 mt-1">📊 Lowest price: ₹{Math.min(...results.map(r => r.price)).toFixed(0)} | 🏪 Stores: {new Set(results.map(r => r.store)).size}</p>
                </div>
                <div className="text-4xl">🎯</div>
              </div>
            </div>

            {/* Store Brands Row */}
            <div className="mb-8 p-4 bg-white rounded-lg shadow-md border border-gray-200">
              <h4 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">📍 Available from {new Set(results.map(r => r.store)).size} Stores</h4>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(results.map(r => r.store))).map(store => {
                  const info = getStoreInfo(store)
                  return (
                    <div key={store} className={`bg-gradient-to-r ${info.color} rounded-full px-4 py-2 text-sm font-bold shadow-md transform transition-all hover:scale-105`}>
                      <span className={`${info.textColor}`}>
                        <span className="mr-2">{info.badge}</span>
                        {store}
                        <span className="ml-2">₹{Math.min(...results.filter(r => r.store === store).map(r => r.price)).toFixed(0)}</span>
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Category Filter Info */}
            <div className="mb-6">
              <div className="inline-flex gap-2 flex-wrap">
                {Array.from(new Set(results.map(r => r.category))).map(cat => (
                  <span key={cat} className="badge badge-lg badge-outline gap-1">
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((r) => {
                const isCheapest = r.price === Math.min(...results.map(x => x.price))
                return (
                  <div key={r.id} className={`relative ${isCheapest ? 'ring-2 ring-green-500 rounded-lg' : ''}`}>
                    {isCheapest && (
                      <div className="absolute -top-3 -right-3 badge badge-success text-white z-10">
                        ⭐ Best Deal!
                      </div>
                    )}
                    <ProductCard product={r} />
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* All Brands Section - Real Store Logos Carousel */}
      <div className="max-w-6xl mx-auto mt-16 pt-12 border-t border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">🛒 Compare 11+ Premium Stores</h2>
          <p className="text-gray-600">All your favorite grocery stores with real logos</p>
        </div>
        
        {/* Horizontal Scrolling Carousel */}
        <div className="relative bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-4 pb-2">
              {allStores.map((store) => (
                <div key={store} className="flex-shrink-0 group">
                  <div className="flex flex-col items-center gap-3 px-4 py-4 rounded-xl hover:bg-white/50 transition-all duration-300 backdrop-blur-sm">
                    <StoreLogo store={store} size="lg" />
                    <span className="text-xs md:text-sm font-semibold text-slate-700 text-center whitespace-nowrap group-hover:text-blue-600 transition-colors">{store}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Fade effect on right side */}
          <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-blue-50 via-purple-50 to-transparent pointer-events-none"></div>
        </div>
        
        {/* Stats Below Carousel */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all">
            <div className="text-3xl font-bold text-blue-600">11+</div>
            <p className="text-xs text-gray-600 mt-1">Partner Stores</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all">
            <div className="text-3xl font-bold text-green-600">💰</div>
            <p className="text-xs text-gray-600 mt-1">Save ₹100-500</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all">
            <div className="text-3xl font-bold text-purple-600">⚡</div>
            <p className="text-xs text-gray-600 mt-1">Real-time Prices</p>
          </div>
        </div>
      </div>
    </div>
  )
}
