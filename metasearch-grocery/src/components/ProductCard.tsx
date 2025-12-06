'use client'
import React, { useState, useEffect } from 'react'
import { StoreProduct, storeInfo } from '../lib/mockStores'

function readList(key: string) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

function writeList(key: string, value: any) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // ignore
  }
}

export default function ProductCard({ product }: { product: StoreProduct }) {
  const [favorited, setFavorited] = useState(false)
  const storeConfig = storeInfo[product.store] || { color: 'from-purple-400 to-purple-600', textColor: 'text-white', badge: '📦' }
  const gradient = storeConfig.color
  const textColor = storeConfig.textColor

  useEffect(() => {
    try {
      const favs = readList('favorites') as StoreProduct[]
      setFavorited(favs.some((f) => f.id === product.id))
    } catch (e) {
      setFavorited(false)
    }
  }, [product.id])

  const toggleFavorite = () => {
    const favs = readList('favorites') as StoreProduct[]
    if (favs.some((f) => f.id === product.id)) {
      const next = favs.filter((f) => f.id !== product.id)
      writeList('favorites', next)
      setFavorited(false)
    } else {
      favs.push(product)
      writeList('favorites', favs)
      setFavorited(true)
    }
  }

  return (
    <div className={`group bg-gradient-to-br ${gradient} ${textColor} rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/20 overflow-hidden`}>
      <div className="p-6 h-full flex flex-col">
        {/* Header with Store Info */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl transform group-hover:scale-110 transition-transform">{storeConfig.badge}</div>
            <div className="flex flex-col">
              <p className="text-sm opacity-90 font-semibold leading-tight">{product.store}</p>
              {product.category && <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full mt-1">{product.category}</span>}
            </div>
          </div>
          <div className="text-3xl">{product.image || '📦'}</div>
        </div>
        
        {/* Product Info */}
        <div className="flex-grow mb-4">
          <h3 className="font-bold text-base md:text-lg leading-snug mb-2">{product.name}</h3>
          {product.description && <p className="text-xs opacity-80 line-clamp-2">{product.description}</p>}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-3"></div>

        {/* Price Section */}
        <div className="mb-4">
          <div className="text-4xl font-bold leading-none mb-1">₹{product.price.toFixed(0)}</div>
          <p className="text-xs opacity-75 font-medium\">Best Value Deal</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {product.storeUrl && (
            <a
              href={product.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-success text-white hover:btn-info border-0 rounded-lg font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-md flex-1"
            >
              <span className="text-lg">🛒</span> Buy Now
            </a>
          )}
          <button
            className={`btn btn-sm rounded-lg transition-all border-0 font-semibold ${
              favorited
                ? 'bg-white text-current hover:scale-110'
                : 'btn-outline text-white hover:bg-white/20 border-white/40'
            }`}
            onClick={toggleFavorite}
            aria-pressed={favorited}
          >
            {favorited ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  )
}
