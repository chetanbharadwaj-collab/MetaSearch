'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from '../../components/ProductCard'
import { StoreProduct } from '../../lib/mockStores'

export default function FavoritesPage() {
  const [items, setItems] = useState<StoreProduct[]>([])

  const load = () => {
    try {
      const raw = localStorage.getItem('favorites')
      setItems(raw ? JSON.parse(raw) : [])
    } catch (e) {
      setItems([])
    }
  }

  useEffect(() => {
    load()
    const onStorage = () => load()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const clearAll = () => {
    localStorage.removeItem('favorites')
    setItems([])
  }

  const removeItem = (id: string) => {
    const next = items.filter((i) => i.id !== id)
    localStorage.setItem('favorites', JSON.stringify(next))
    setItems(next)
  }

  return (
    <div className="w-full">
      {/* Header - Premium Design */}
      <div className="relative max-w-6xl mx-auto mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 rounded-3xl blur-2xl opacity-20"></div>
        <div className="relative bg-gradient-to-br from-red-600 via-pink-600 to-rose-600 text-white rounded-3xl shadow-2xl p-8 md:p-16 text-center border border-white/10 backdrop-blur-sm">
          <div className="mb-4 text-6xl animate-bounce">❤️</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">My Favorite Deals</h1>
          <p className="text-lg opacity-95">Your saved grocery items for quick access and smart shopping</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {items.length === 0 && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl shadow-2xl p-12 text-center">
              <div className="text-6xl mb-4">💝</div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">No Favorites Yet</h2>
              <p className="text-gray-600 mb-8 text-lg">Start searching and click the heart icon ❤️ to add your favorite deals!</p>
              <a href="/" className="btn btn-primary btn-lg rounded-xl border-0 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white shadow-lg">
                → Start Searching
              </a>
            </div>
          </div>
        )}

        {items.length > 0 && (
          <div>
            <div className="mb-8 flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1 p-6 bg-gradient-to-r from-red-100 to-pink-100 rounded-2xl border-2 border-red-200">
                <h3 className="text-2xl font-bold text-red-900">Total Favorites: {items.length}</h3>
                <p className="text-sm text-red-700 mt-1">Your curated collection of best deals</p>
              </div>
              <button className="btn btn-error btn-lg rounded-xl border-0 shadow-lg hover:shadow-xl" onClick={clearAll}>
                🗑️ Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div key={item.id} className="flex flex-col h-full">
                  <div className="flex-grow">
                    <ProductCard product={item} />
                  </div>
                  <button
                    className="mt-3 w-full btn btn-outline rounded-lg border-red-300 text-red-600 hover:bg-red-50 hover:border-red-500 transition-all font-semibold"
                    onClick={() => removeItem(item.id)}
                  >
                    ❌ Remove from Favorites
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
