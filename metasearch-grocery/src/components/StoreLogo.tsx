'use client'
import React from 'react'

interface StoreLogoProps {
  store: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/**
 * Place logo images in: public/logos/
 * Example filenames:
 * - amazon-fresh.png
 * - bigbasket.png
 * - blinkit.png
 * - zepto.png
 * - flipkart.png
 * - instamart.png
 * - jioinstamart.png
 * - reliance-fresh.png
 * - freshmart.png
 * - quickshop.png
 * - dailygrocery.png
 * - default.png
 */

const storeLogos: Record<string, { logo: string }> = {
  'Amazon Fresh':        { logo: '/logos/amazon-fresh.png' },
  'BigBasket':           { logo: '/logos/bigbasket.png' },
  'Blinkit':             { logo: '/logos/blinkit.png' },
  'Zepto':               { logo: '/logos/zepto.png' },
  'Flipkart Supermart':  { logo: '/logos/flipkart.png' },
  'Swiggy Instamart':    { logo: '/logos/instamart.png' },
  'Jio Instamart':       { logo: '/logos/jioinstamart.png' },
  'Reliance Fresh':      { logo: '/logos/reliance-fresh.png' },
  'FreshMart':           { logo: '/logos/freshmart.png' },
  'QuickShop':           { logo: '/logos/quickshop.png' },
  'DailyGrocery':        { logo: '/logos/dailygrocery.png' },
}

export default function StoreLogo({ store, size = 'md', className = '' }: StoreLogoProps) {
  const logoData = storeLogos[store] || storeLogos['FreshMart']

  const sizeClasses: Record<string, string> = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  }

  return (
    <div
      role="img"
      aria-label={`${store} logo`}
      className={`flex items-center justify-center transform transition-all duration-300 hover:scale-110 cursor-pointer ${className}`}
    >
      <img
        src={logoData.logo ?? '/logos/default.png'}
        alt={store}
        loading="lazy"
        className={`${sizeClasses[size]} object-contain`}
        onError={(e) => {
          const target = e.currentTarget as HTMLImageElement
          if (!target.src.endsWith('/logos/default.png'))
            target.src = '/logos/default.png'
        }}
      />
    </div>
  )
}
