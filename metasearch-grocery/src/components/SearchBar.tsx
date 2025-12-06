import React from 'react'

type Props = {
  value: string
  onChange: (v: string) => void
  onSearch: () => void
}

export default function SearchBar({ value, onChange, onSearch }: Props) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div className="w-full">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="🔍 Search groceries... (e.g., Bananas, Milk, Apples)"
          className="input input-bordered w-full text-lg bg-white/50 backdrop-blur-sm border-2 border-blue-200/50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-xl transition-all hover:border-blue-300"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="btn btn-primary text-white font-bold px-8 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
          onClick={onSearch}
        >
          <span className="text-lg">🔍</span> Search
        </button>
      </div>
      <label className="label mt-2">
        <span className="label-text-alt text-gray-500">💡 Tip: Try searching for common items like bananas, milk, bread, or eggs for best results</span>
      </label>
    </div>
  )
}
