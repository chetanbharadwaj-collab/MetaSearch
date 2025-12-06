'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from '../../components/ProductCard'
import { StoreProduct, storeInfo } from '../../lib/mockStores'

export default function ComparePage() {
  const [items, setItems] = useState<StoreProduct[]>([])
  const [mounted, setMounted] = useState(false)

  const load = () => {
    try {
      const raw = localStorage.getItem('compare')
      const parsed = raw ? JSON.parse(raw) : []
      setItems(parsed)
    } catch (e) {
      setItems([])
    }
  }

  useEffect(() => {
    setMounted(true)
    load()
    
    // Listen for storage changes in other tabs
    const onStorage = () => load()
    window.addEventListener('storage', onStorage)
    
    // Also listen for custom storage event
    window.addEventListener('compareUpdate', load)
    
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('compareUpdate', load)
    }
  }, [])

  const clearAll = () => {
    localStorage.removeItem('compare')
    setItems([])
  }

  const removeItem = (id: string) => {
    const next = items.filter((i) => i.id !== id)
    localStorage.setItem('compare', JSON.stringify(next))
    setItems(next)
  }

  // group by product name to show cheapest per name
  const grouped: Record<string, StoreProduct[]> = {}
  items.forEach((it) => {
    grouped[it.name] = grouped[it.name] || []
    grouped[it.name].push(it)
  })

  if (!mounted) return null

  // Get unique stores from comparison items
  const uniqueStores = Array.from(new Set(items.map(i => i.store))).sort()

  return (
    <div className="w-full">
      {/* Header - Premium Design */}
      <div className="relative max-w-6xl mx-auto mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-3xl blur-2xl opacity-20"></div>
        <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 text-white rounded-3xl shadow-2xl p-8 md:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">📊 Compare Products</h1>
              <p className="text-lg opacity-90">{items.length} item{items.length !== 1 ? 's' : ''} selected from {uniqueStores.length} store{uniqueStores.length !== 1 ? 's' : ''}</p>
            </div>
            {items.length > 0 && (
              <button className="btn btn-error btn-lg rounded-xl border-0 shadow-lg hover:shadow-xl transition-all transform hover:scale-105" onClick={clearAll}>
                🗑️ Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Brands Being Compared */}
      {items.length > 0 && (
        <div className="max-w-6xl mx-auto mb-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">🏪 Comparing Across These Stores</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {uniqueStores.map(store => {
              const info = storeInfo[store] || { color: 'from-purple-400 to-purple-600', textColor: 'text-white', badge: '📦' }
              const storeItems = items.filter(i => i.store === store)
              const minPrice = Math.min(...storeItems.map(i => i.price))
              return (
                <div key={store} className={`bg-gradient-to-br ${info.color} rounded-2xl p-6 text-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 border border-white/20 cursor-pointer`}>
                  <div className={`text-4xl mb-2`}>{info.badge}</div>
                  <div className={`${info.textColor} font-bold text-lg mb-1`}>{store}</div>
                  <div className={`${info.textColor} text-sm opacity-80 mb-3`}>{storeItems.length} item{storeItems.length !== 1 ? 's' : ''}</div>
                  <div className={`${info.textColor} font-bold text-2xl`}>₹{minPrice.toFixed(0)}</div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">No Items to Compare</h2>
            <p className="text-gray-600 mb-8 text-lg">Click the "📊 Compare" button on any product to add it here and start comparing prices!</p>
            <a href="/" className="btn btn-primary btn-lg rounded-xl border-0 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg">
              ← Back to Search
            </a>
          </div>
        </div>
      )}

      {items.length > 0 && (
        <div className="max-w-6xl mx-auto">
          <div className="space-y-8">
            {Object.keys(grouped).map((name) => {
              const list = grouped[name].slice().sort((a, b) => a.price - b.price)
              const cheapest = list[0]
              const maxPrice = Math.max(...list.map(p => p.price))
              const savings = maxPrice - cheapest.price
              
              return (
                <div key={name} className="card bg-base-100 shadow-lg border-2 border-gray-200 overflow-hidden">
                  <div className="card-body">
                    {/* Product Name & Savings */}
                    <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-gray-200">
                      <div>
                        <h2 className="card-title text-2xl">{name}</h2>
                        <p className="text-sm text-gray-600">Showing {list.length} store{list.length !== 1 ? 's' : ''}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-green-600">₹{cheapest.price.toFixed(0)}</div>
                        <div className="text-sm text-gray-600">Best Price</div>
                        {savings > 0 && <div className="badge badge-success text-white mt-2">Save ₹{savings.toFixed(0)}</div>}
                      </div>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {list.map((p, idx) => (
                        <div
                          key={p.id}
                          className={`flex flex-col gap-3 p-4 rounded-lg transition-all ${
                            idx === 0
                              ? 'ring-2 ring-green-500 bg-green-50'
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          {idx === 0 && (
                            <div className="flex gap-2 items-center">
                              <span className="badge badge-success text-white">✨ BEST PRICE</span>
                              <span className="badge badge-outline">Save ₹{(maxPrice - p.price).toFixed(0)}</span>
                            </div>
                          )}
                          
                          <ProductCard product={p} />
                          
                          <div className="flex gap-2 mt-3">
                            {p.storeUrl && (
                              <a
                                href={p.storeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-success text-white flex-1"
                              >
                                🛒 Buy Now
                              </a>
                            )}
                            <button
                              className="btn btn-sm btn-outline flex-1"
                              onClick={() => removeItem(p.id)}
                            >
                              ❌ Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Summary Card */}
          <div className="mt-8 card bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg">
            <div className="card-body">
              <h3 className="card-title">💡 Comparison Summary</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Total items compared: <strong>{Object.keys(grouped).length}</strong></li>
                <li>Lowest price available: <strong className="text-green-600">₹{Math.min(...items.map(i => i.price)).toFixed(0)}</strong></li>
                <li>Highest price available: <strong className="text-red-600">₹{Math.max(...items.map(i => i.price)).toFixed(0)}</strong></li>
                <li>Stores involved: <strong>{uniqueStores.length}</strong></li>
                <li>Total potential savings: <strong className="text-green-600">₹{(Math.max(...items.map(i => i.price)) - Math.min(...items.map(i => i.price)) * Object.keys(grouped).length).toFixed(0)}</strong></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
