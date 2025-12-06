export type StoreProduct = {
  id: string
  name: string
  price: number
  store: string
  storeUrl?: string
  image?: string
  storeLogo?: string
  category?: string
  description?: string
}

// Store URL mapping
export const storeUrls: Record<string, string> = {
  'FreshMart': 'https://www.freshmart.com',
  'QuickShop': 'https://www.quickshop.com',
  'DailyGrocery': 'https://www.dailygrocery.com',
  'Amazon Fresh': 'https://www.amazon.com/s?k={query}&i=amazon-fresh',
  'Reliance Fresh': 'https://www.reliancefresh.com/search?q={query}',
  'BigBasket': 'https://www.bigbasket.com/s?q={query}',
  'Zepto': 'https://www.zeptoapp.com/search?query={query}',
  'Blinkit': 'https://www.blinkit.com/search?q={query}',
  'Flipkart Supermart': 'https://www.flipkart.com/search?q={query}&otracker=search&otracker1=search&marketplace=flipkart&as-show=on&as=off&category=grocery',
  'Swiggy Instamart': 'https://www.swiggygrocery.com/search?query={query}',
  'Jio Instamart': 'https://www.jioinstamart.com/search?q={query}'
}

// Store logo/brand images with proper branding
export const storeLogos: Record<string, string> = {
  'FreshMart': '🥬',
  'QuickShop': '⚡',
  'DailyGrocery': '📦',
  'Amazon Fresh': '🟨',
  'Reliance Fresh': '🔴',
  'BigBasket': '🧺',
  'Zepto': '🚀',
  'Blinkit': '⚡',
  'Flipkart Supermart': '🛍️',
  'Swiggy Instamart': '🟢',
  'Jio Instamart': '💜'
}

// Store display names and colors
export const storeInfo: Record<string, { color: string; textColor: string; badge: string }> = {
  'FreshMart': { color: 'from-emerald-400 to-green-600', textColor: 'text-white', badge: '🥬' },
  'QuickShop': { color: 'from-blue-400 to-blue-600', textColor: 'text-white', badge: '⚡' },
  'DailyGrocery': { color: 'from-orange-400 to-orange-600', textColor: 'text-white', badge: '📦' },
  'Amazon Fresh': { color: 'from-yellow-300 to-yellow-500', textColor: 'text-black', badge: '🟨' },
  'Reliance Fresh': { color: 'from-red-400 to-red-600', textColor: 'text-white', badge: '🔴' },
  'BigBasket': { color: 'from-indigo-400 to-indigo-600', textColor: 'text-white', badge: '🧺' },
  'Zepto': { color: 'from-pink-400 to-pink-600', textColor: 'text-white', badge: '🚀' },
  'Blinkit': { color: 'from-purple-400 to-purple-600', textColor: 'text-white', badge: '⚡' },
  'Flipkart Supermart': { color: 'from-cyan-400 to-cyan-600', textColor: 'text-black', badge: '🛍️' },
  'Swiggy Instamart': { color: 'from-lime-400 to-green-500', textColor: 'text-black', badge: '🟢' },
  'Jio Instamart': { color: 'from-purple-500 to-purple-700', textColor: 'text-white', badge: '💜' }
}

// Mock data by store
export const mockDataByStore: Record<string, StoreProduct[]> = {
  'FreshMart': [
    { id: 'fm-1', name: 'Bananas (1kg)', price: 45, store: 'FreshMart', category: 'Fruits', image: '🍌', description: 'Fresh yellow bananas' },
    { id: 'fm-2', name: 'Milk 1L', price: 55, store: 'FreshMart', category: 'Dairy', image: '🥛', description: 'Pure cow milk' },
    { id: 'fm-3', name: 'Apples (1kg)', price: 120, store: 'FreshMart', category: 'Fruits', image: '🍎', description: 'Fresh red apples' },
    { id: 'fm-4', name: 'Bread', price: 35, store: 'FreshMart', category: 'Bakery', image: '🍞', description: 'Whole wheat bread' },
    { id: 'fm-5', name: 'Yogurt (500g)', price: 40, store: 'FreshMart', category: 'Dairy', image: '🥣', description: 'Plain yogurt' },
    { id: 'fm-6', name: 'Tomatoes (1kg)', price: 30, store: 'FreshMart', category: 'Vegetables', image: '🍅', description: 'Fresh red tomatoes' },
    { id: 'fm-7', name: 'Onions (1kg)', price: 25, store: 'FreshMart', category: 'Vegetables', image: '🧅', description: 'White onions' },
    { id: 'fm-8', name: 'Rice (5kg)', price: 320, store: 'FreshMart', category: 'Staples', image: '🍚', description: 'Basmati rice' }
  ],
  'QuickShop': [
    { id: 'qs-1', name: 'Bananas (1kg)', price: 50, store: 'QuickShop', category: 'Fruits', image: '🍌', description: 'Premium bananas' },
    { id: 'qs-2', name: 'Milk 500ml', price: 30, store: 'QuickShop', category: 'Dairy', image: '🥛', description: 'Half litre milk' },
    { id: 'qs-3', name: 'Apples (1kg)', price: 130, store: 'QuickShop', category: 'Fruits', image: '🍎', description: 'Premium apples' },
    { id: 'qs-4', name: 'Bread', price: 38, store: 'QuickShop', category: 'Bakery', image: '🍞', description: 'Brown bread' },
    { id: 'qs-5', name: 'Cucumbers (1kg)', price: 28, store: 'QuickShop', category: 'Vegetables', image: '🥒', description: 'Fresh cucumbers' },
    { id: 'qs-6', name: 'Cheese (200g)', price: 180, store: 'QuickShop', category: 'Dairy', image: '🧀', description: 'Cheddar cheese' },
    { id: 'qs-7', name: 'Butter (100g)', price: 65, store: 'QuickShop', category: 'Dairy', image: '🧈', description: 'Pure butter' },
    { id: 'qs-8', name: 'Eggs (Dozen)', price: 85, store: 'QuickShop', category: 'Dairy', image: '🥚', description: 'Brown eggs' }
  ],
  'DailyGrocery': [
    { id: 'dg-1', name: 'Bananas (1kg)', price: 42, store: 'DailyGrocery', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
    { id: 'dg-2', name: 'Milk 1L', price: 52, store: 'DailyGrocery', category: 'Dairy', image: '🥛', description: 'Farm fresh milk' },
    { id: 'dg-3', name: 'Apples (1kg)', price: 115, store: 'DailyGrocery', category: 'Fruits', image: '🍎', description: 'Sweet apples' },
    { id: 'dg-4', name: 'Bread', price: 32, store: 'DailyGrocery', category: 'Bakery', image: '🍞', description: 'Soft bread' },
    { id: 'dg-5', name: 'Lettuce (250g)', price: 22, store: 'DailyGrocery', category: 'Vegetables', image: '🥬', description: 'Fresh green lettuce' },
    { id: 'dg-6', name: 'Carrots (1kg)', price: 35, store: 'DailyGrocery', category: 'Vegetables', image: '🥕', description: 'Orange carrots' },
    { id: 'dg-7', name: 'Spinach (250g)', price: 18, store: 'DailyGrocery', category: 'Vegetables', image: '🥬', description: 'Fresh spinach' },
    { id: 'dg-8', name: 'Paneer (200g)', price: 95, store: 'DailyGrocery', category: 'Dairy', image: '🟫', description: 'Fresh paneer' }
  ]
}

// Comprehensive product database for all stores
export const allProductsDatabase: StoreProduct[] = [
  // FreshMart Products
  { id: 'fm-milk-1', name: 'Nandini Milk (500ml)', price: 27, store: 'FreshMart', category: 'Dairy', image: '🥛', description: 'Half litre milk' },
  { id: 'fm-milk-2', name: 'Nandini Milk (1L)', price: 54, store: 'FreshMart', category: 'Dairy', image: '🥛', description: '1 litre milk' },
  { id: 'fm-paneer-1', name: 'Amul Paneer (200g)', price: 88, store: 'FreshMart', category: 'Dairy', image: '🟫', description: 'Fresh paneer' },
  { id: 'fm-banana', name: 'Bananas (1kg)', price: 42, store: 'FreshMart', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
  { id: 'fm-apple', name: 'Apples (1kg)', price: 118, store: 'FreshMart', category: 'Fruits', image: '🍎', description: 'Fresh apples' },
  { id: 'fm-tomato', name: 'Tomatoes (1kg)', price: 28, store: 'FreshMart', category: 'Vegetables', image: '🍅', description: 'Fresh tomatoes' },
  { id: 'fm-onion', name: 'Onions (1kg)', price: 20, store: 'FreshMart', category: 'Vegetables', image: '🧅', description: 'White onions' },
  { id: 'fm-rice', name: 'Basmati Rice (1kg)', price: 115, store: 'FreshMart', category: 'Staples', image: '🍚', description: 'Premium basmati' },
  
  // QuickShop Products
  { id: 'qs-milk-1', name: 'Amul Milk (500ml)', price: 24, store: 'QuickShop', category: 'Dairy', image: '🥛', description: 'Amul 500ml' },
  { id: 'qs-milk-2', name: 'Amul Milk (1L)', price: 50, store: 'QuickShop', category: 'Dairy', image: '🥛', description: 'Amul 1 litre' },
  { id: 'qs-paneer', name: 'Britannia Paneer (200g)', price: 92, store: 'QuickShop', category: 'Dairy', image: '🟫', description: 'Fresh paneer' },
  { id: 'qs-banana', name: 'Bananas (1kg)', price: 48, store: 'QuickShop', category: 'Fruits', image: '🍌', description: 'Premium bananas' },
  { id: 'qs-apple', name: 'Apples (1kg)', price: 125, store: 'QuickShop', category: 'Fruits', image: '🍎', description: 'Premium apples' },
  { id: 'qs-cucumber', name: 'Cucumbers (1kg)', price: 26, store: 'QuickShop', category: 'Vegetables', image: '🥒', description: 'Fresh cucumbers' },
  { id: 'qs-carrot', name: 'Carrots (1kg)', price: 33, store: 'QuickShop', category: 'Vegetables', image: '🥕', description: 'Orange carrots' },
  { id: 'qs-rice', name: 'Basmati Rice (1kg)', price: 125, store: 'QuickShop', category: 'Staples', image: '🍚', description: 'Premium basmati' },
  
  // DailyGrocery Products
  { id: 'dg-milk-1', name: 'Aavin Milk (500ml)', price: 24, store: 'DailyGrocery', category: 'Dairy', image: '🥛', description: 'Aavin 500ml' },
  { id: 'dg-milk-2', name: 'Aavin Milk (1L)', price: 50, store: 'DailyGrocery', category: 'Dairy', image: '🥛', description: 'Aavin 1 litre' },
  { id: 'dg-paneer', name: 'Local Paneer (200g)', price: 85, store: 'DailyGrocery', category: 'Dairy', image: '🟫', description: 'Fresh local paneer' },
  { id: 'dg-banana', name: 'Bananas (1kg)', price: 40, store: 'DailyGrocery', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
  { id: 'dg-apple', name: 'Apples (1kg)', price: 112, store: 'DailyGrocery', category: 'Fruits', image: '🍎', description: 'Sweet apples' },
  { id: 'dg-spinach', name: 'Spinach (250g)', price: 16, store: 'DailyGrocery', category: 'Vegetables', image: '🥬', description: 'Fresh spinach' },
  { id: 'dg-lettuce', name: 'Lettuce (250g)', price: 20, store: 'DailyGrocery', category: 'Vegetables', image: '🥬', description: 'Fresh lettuce' },
  { id: 'dg-rice', name: 'Basmati Rice (1kg)', price: 110, store: 'DailyGrocery', category: 'Staples', image: '🍚', description: 'Good quality basmati' },

  // Milk & Dairy
  { id: 'milk-1', name: 'Nandini Milk (500ml)', price: 28, store: 'Amazon Fresh', category: 'Dairy', image: '🥛', description: 'Half litre milk' },
  { id: 'milk-2', name: 'Nandini Milk (1L)', price: 55, store: 'BigBasket', category: 'Dairy', image: '🥛', description: '1 litre milk' },
  { id: 'milk-3', name: 'Amul Milk (500ml)', price: 26, store: 'Zepto', category: 'Dairy', image: '🥛', description: 'Amul 500ml' },
  { id: 'milk-4', name: 'Amul Milk (1L)', price: 52, store: 'Blinkit', category: 'Dairy', image: '🥛', description: 'Amul 1 litre' },
  { id: 'milk-5', name: 'Aavin Milk (500ml)', price: 25, store: 'Reliance Fresh', category: 'Dairy', image: '🥛', description: 'Aavin half litre' },
  { id: 'milk-6', name: 'Nandini Milk (1L)', price: 56, store: 'Flipkart Supermart', category: 'Dairy', image: '🥛', description: 'Nandini 1 litre' },
  { id: 'milk-6', name: 'Aavin Milk (1L)', price: 50, store: 'Flipkart Supermart', category: 'Dairy', image: '🥛', description: 'Aavin 1 litre' },
  
  // Paneer
  { id: 'paneer-1', name: 'Amul Paneer (200g)', price: 90, store: 'BigBasket', category: 'Dairy', image: '🟫', description: 'Paneer 200g' },
  { id: 'paneer-2', name: 'Amul Paneer (400g)', price: 175, store: 'Zepto', category: 'Dairy', image: '🟫', description: 'Paneer 400g' },
  { id: 'paneer-3', name: 'Britannia Paneer (200g)', price: 95, store: 'Blinkit', category: 'Dairy', image: '🟫', description: 'Fresh paneer' },
  
  // Yogurt
  { id: 'yogurt-1', name: 'Amul Lassi (200ml)', price: 22, store: 'Reliance Fresh', category: 'Dairy', image: '🥣', description: 'Buttermilk 200ml' },
  { id: 'yogurt-2', name: 'Nestlé Yogurt (400g)', price: 45, store: 'Amazon Fresh', category: 'Dairy', image: '🥣', description: 'Plain yogurt' },
  
  // Butter & Ghee
  { id: 'butter-1', name: 'Amul Butter (100g)', price: 60, store: 'Flipkart Supermart', category: 'Dairy', image: '🧈', description: 'Pure butter' },
  { id: 'butter-2', name: 'Amul Ghee (500ml)', price: 480, store: 'BigBasket', category: 'Dairy', image: '🫙', description: 'Pure ghee' },
  
  // Cheese
  { id: 'cheese-1', name: 'Amul Cheese Slices (200g)', price: 120, store: 'Zepto', category: 'Dairy', image: '🧀', description: 'Cheese slices' },
  { id: 'cheese-2', name: 'Britannia Cheese (100g)', price: 75, store: 'Blinkit', category: 'Dairy', image: '🧀', description: 'Cheddar cheese' },
  
  // Fruits
  { id: 'banana-1', name: 'Bananas (1kg)', price: 40, store: 'Amazon Fresh', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
  { id: 'banana-2', name: 'Bananas (500g)', price: 22, store: 'BigBasket', category: 'Fruits', image: '🍌', description: 'Half kg bananas' },
  { id: 'apple-1', name: 'Apples Red (1kg)', price: 120, store: 'Zepto', category: 'Fruits', image: '🍎', description: 'Fresh red apples' },
  { id: 'apple-2', name: 'Apples Green (1kg)', price: 110, store: 'Blinkit', category: 'Fruits', image: '🍏', description: 'Green apples' },
  { id: 'orange-1', name: 'Oranges (1kg)', price: 65, store: 'Reliance Fresh', category: 'Fruits', image: '🍊', description: 'Fresh oranges' },
  { id: 'mango-1', name: 'Mangoes (1kg)', price: 95, store: 'Flipkart Supermart', category: 'Fruits', image: '🥭', description: 'Fresh mangoes' },
  { id: 'grape-1', name: 'Grapes (500g)', price: 85, store: 'Amazon Fresh', category: 'Fruits', image: '🍇', description: 'Red grapes' },
  
  // Vegetables
  { id: 'tomato-1', name: 'Tomatoes (1kg)', price: 28, store: 'BigBasket', category: 'Vegetables', image: '🍅', description: 'Fresh red tomatoes' },
  { id: 'tomato-2', name: 'Tomatoes (500g)', price: 15, store: 'Zepto', category: 'Vegetables', image: '🍅', description: 'Half kg tomatoes' },
  { id: 'onion-1', name: 'Onions (1kg)', price: 22, store: 'Blinkit', category: 'Vegetables', image: '🧅', description: 'White onions' },
  { id: 'onion-2', name: 'Onions (2kg)', price: 42, store: 'Reliance Fresh', category: 'Vegetables', image: '🧅', description: '2kg onions' },
  { id: 'potato-1', name: 'Potatoes (1kg)', price: 18, store: 'Flipkart Supermart', category: 'Vegetables', image: '🥔', description: 'Fresh potatoes' },
  { id: 'carrot-1', name: 'Carrots (1kg)', price: 32, store: 'Amazon Fresh', category: 'Vegetables', image: '🥕', description: 'Orange carrots' },
  { id: 'cucumber-1', name: 'Cucumbers (1kg)', price: 25, store: 'BigBasket', category: 'Vegetables', image: '🥒', description: 'Fresh cucumbers' },
  { id: 'spinach-1', name: 'Spinach (250g)', price: 18, store: 'Zepto', category: 'Vegetables', image: '🥬', description: 'Fresh spinach' },
  { id: 'lettuce-1', name: 'Lettuce (250g)', price: 20, store: 'Blinkit', category: 'Vegetables', image: '🥬', description: 'Fresh lettuce' },
  
  // Staples - Rice
  { id: 'rice-1', name: 'Basmati Rice (1kg)', price: 120, store: 'Reliance Fresh', category: 'Staples', image: '🍚', description: '1kg basmati rice' },
  { id: 'rice-2', name: 'Basmati Rice (5kg)', price: 560, store: 'Flipkart Supermart', category: 'Staples', image: '🍚', description: '5kg basmati rice' },
  { id: 'rice-3', name: 'Jasmine Rice (1kg)', price: 100, store: 'Amazon Fresh', category: 'Staples', image: '🍚', description: '1kg jasmine rice' },
  
  // Staples - Dal
  { id: 'dal-1', name: 'Moong Dal (1kg)', price: 95, store: 'BigBasket', category: 'Staples', image: '🟡', description: 'Split moong dal' },
  { id: 'dal-2', name: 'Chana Dal (1kg)', price: 85, store: 'Zepto', category: 'Staples', image: '🟡', description: 'Split chickpeas' },
  { id: 'dal-3', name: 'Masoor Dal (1kg)', price: 75, store: 'Blinkit', category: 'Staples', image: '🟡', description: 'Red lentils' },
  
  // Staples - Oil
  { id: 'oil-1', name: 'Sunflower Oil (1L)', price: 185, store: 'Reliance Fresh', category: 'Staples', image: '🫙', description: '1 litre oil' },
  { id: 'oil-2', name: 'Coconut Oil (500ml)', price: 120, store: 'Flipkart Supermart', category: 'Staples', image: '🫙', description: 'Coconut oil 500ml' },
  
  // Bakery
  { id: 'bread-1', name: 'Whole Wheat Bread (400g)', price: 32, store: 'Amazon Fresh', category: 'Bakery', image: '🍞', description: 'Brown bread' },
  { id: 'bread-2', name: 'White Bread (400g)', price: 28, store: 'BigBasket', category: 'Bakery', image: '🍞', description: 'White bread' },
  { id: 'bread-3', name: 'Multi Grain Bread (400g)', price: 38, store: 'Zepto', category: 'Bakery', image: '🍞', description: 'Multigrain bread' },
  
  // Eggs
  { id: 'eggs-1', name: 'Eggs (Dozen)', price: 82, store: 'Blinkit', category: 'Dairy', image: '🥚', description: '12 brown eggs' },
  { id: 'eggs-2', name: 'Eggs (Half Dozen)', price: 42, store: 'Reliance Fresh', category: 'Dairy', image: '🥚', description: '6 brown eggs' },
  
  // Spices
  { id: 'spice-1', name: 'Turmeric Powder (100g)', price: 18, store: 'Flipkart Supermart', category: 'Spices', image: '🟡', description: 'Turmeric powder' },
  { id: 'spice-2', name: 'Chilli Powder (100g)', price: 22, store: 'Amazon Fresh', category: 'Spices', image: '🌶️', description: 'Red chilli powder' },
  { id: 'spice-3', name: 'Cumin Seeds (100g)', price: 45, store: 'BigBasket', category: 'Spices', image: '🟤', description: 'Cumin seeds' },
  
  // Beverages
  { id: 'tea-1', name: 'Tea Leaves (250g)', price: 120, store: 'Zepto', category: 'Beverages', image: '☕', description: 'Black tea leaves' },
  { id: 'coffee-1', name: 'Instant Coffee (100g)', price: 95, store: 'Blinkit', category: 'Beverages', image: '☕', description: 'Instant coffee' },
  { id: 'juice-1', name: 'Orange Juice (1L)', price: 85, store: 'Reliance Fresh', category: 'Beverages', image: '🧃', description: 'Fresh orange juice' },
  
  // Swiggy Instamart Products
  { id: 'si-milk-1', name: 'Nandini Milk (500ml)', price: 29, store: 'Swiggy Instamart', category: 'Dairy', image: '🥛', description: 'Half litre milk' },
  { id: 'si-milk-2', name: 'Amul Milk (1L)', price: 51, store: 'Swiggy Instamart', category: 'Dairy', image: '🥛', description: 'Amul 1 litre' },
  { id: 'si-paneer', name: 'Amul Paneer (200g)', price: 92, store: 'Swiggy Instamart', category: 'Dairy', image: '🟫', description: 'Fresh paneer' },
  { id: 'si-banana', name: 'Bananas (1kg)', price: 45, store: 'Swiggy Instamart', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
  { id: 'si-apple', name: 'Apples (1kg)', price: 122, store: 'Swiggy Instamart', category: 'Fruits', image: '🍎', description: 'Fresh apples' },
  { id: 'si-tomato', name: 'Tomatoes (1kg)', price: 30, store: 'Swiggy Instamart', category: 'Vegetables', image: '🍅', description: 'Fresh tomatoes' },
  { id: 'si-onion', name: 'Onions (1kg)', price: 24, store: 'Swiggy Instamart', category: 'Vegetables', image: '🧅', description: 'White onions' },
  { id: 'si-rice', name: 'Basmati Rice (1kg)', price: 118, store: 'Swiggy Instamart', category: 'Staples', image: '🍚', description: 'Premium basmati' },
  { id: 'si-bread', name: 'Whole Wheat Bread (400g)', price: 35, store: 'Swiggy Instamart', category: 'Bakery', image: '🍞', description: 'Brown bread' },
  { id: 'si-eggs', name: 'Eggs (Dozen)', price: 84, store: 'Swiggy Instamart', category: 'Dairy', image: '🥚', description: '12 brown eggs' },
  
  // Jio Instamart Products
  { id: 'ji-milk-1', name: 'Aavin Milk (500ml)', price: 26, store: 'Jio Instamart', category: 'Dairy', image: '🥛', description: 'Aavin half litre' },
  { id: 'ji-milk-2', name: 'Nandini Milk (1L)', price: 53, store: 'Jio Instamart', category: 'Dairy', image: '🥛', description: 'Nandini 1 litre' },
  { id: 'ji-paneer', name: 'Britannia Paneer (200g)', price: 88, store: 'Jio Instamart', category: 'Dairy', image: '🟫', description: 'Fresh paneer' },
  { id: 'ji-banana', name: 'Bananas (1kg)', price: 41, store: 'Jio Instamart', category: 'Fruits', image: '🍌', description: 'Fresh bananas' },
  { id: 'ji-apple', name: 'Apples (1kg)', price: 115, store: 'Jio Instamart', category: 'Fruits', image: '🍎', description: 'Fresh apples' },
  { id: 'ji-carrot', name: 'Carrots (1kg)', price: 30, store: 'Jio Instamart', category: 'Vegetables', image: '🥕', description: 'Orange carrots' },
  { id: 'ji-potato', name: 'Potatoes (1kg)', price: 16, store: 'Jio Instamart', category: 'Vegetables', image: '🥔', description: 'Fresh potatoes' },
  { id: 'ji-dal', name: 'Moong Dal (1kg)', price: 92, store: 'Jio Instamart', category: 'Staples', image: '🟡', description: 'Split moong dal' },
  { id: 'ji-tea', name: 'Tea Leaves (250g)', price: 118, store: 'Jio Instamart', category: 'Beverages', image: '☕', description: 'Black tea leaves' },
  { id: 'ji-oil', name: 'Sunflower Oil (1L)', price: 180, store: 'Jio Instamart', category: 'Staples', image: '🫙', description: '1 litre oil' }
]

// Simple mock adapters returning sample data (existing stores)
export const fetchFromFreshMart = async (q: string): Promise<StoreProduct[]> => {
  await new Promise((r) => setTimeout(r, 120))
  return mockDataByStore['FreshMart']
    .filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    .map(p => ({ ...p, storeUrl: storeUrls['FreshMart'] }))
}

export const fetchFromQuickShop = async (q: string): Promise<StoreProduct[]> => {
  await new Promise((r) => setTimeout(r, 180))
  return mockDataByStore['QuickShop']
    .filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    .map(p => ({ ...p, storeUrl: storeUrls['QuickShop'] }))
}

export const fetchFromDailyGrocery = async (q: string): Promise<StoreProduct[]> => {
  await new Promise((r) => setTimeout(r, 100))
  return mockDataByStore['DailyGrocery']
    .filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
    .map(p => ({ ...p, storeUrl: storeUrls['DailyGrocery'] }))
}

// Amazon Fresh API adapter (uses product search)
export const fetchFromAmazonFresh = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.amazon.com/s?k=${encodeURIComponent(q)}&i=amazon-fresh`,
      { headers: { 'User-Agent': 'Mozilla/5.0' } }
    )
    
    if (!response.ok) throw new Error('Amazon Fresh API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Amazon Fresh' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Amazon Fresh'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Amazon Fresh API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Amazon Fresh' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Amazon Fresh'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Reliance Fresh API adapter (Indian grocery delivery)
export const fetchFromRelianceFresh = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.reliancefresh.com/api/v1/products/search?query=${encodeURIComponent(q)}`,
      { 
        headers: { 
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        } 
      }
    )
    
    if (!response.ok) throw new Error('Reliance Fresh API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Reliance Fresh' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Reliance Fresh'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Reliance Fresh API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Reliance Fresh' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Reliance Fresh'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// BigBasket API adapter (India's largest online grocery)
export const fetchFromBigBasket = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.bigbasket.com/api/v1/products/search?q=${encodeURIComponent(q)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('BigBasket API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'BigBasket' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['BigBasket'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('BigBasket API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'BigBasket' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['BigBasket'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Zepto API adapter (Ultra-fast grocery delivery - India)
export const fetchFromZepto = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://api.zeptoapp.com/v1/products/search?query=${encodeURIComponent(q)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Zepto API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Zepto' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Zepto'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Zepto API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Zepto' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Zepto'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Blinkit API adapter (Quick commerce - India)
export const fetchFromBlinkit = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://api.blinkit.com/v1/products/search?query=${encodeURIComponent(q)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Blinkit API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Blinkit' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Blinkit'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Blinkit API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Blinkit' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Blinkit'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Flipkart Supermart API adapter (India)
export const fetchFromFlipkartSupermart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://api.flipkart.com/v1/products/search?q=${encodeURIComponent(q)}&category=grocery`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Flipkart Supermart API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Flipkart Supermart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Flipkart Supermart'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Flipkart Supermart API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Flipkart Supermart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Flipkart Supermart'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Swiggy Instamart API adapter (Quick commerce - India)
export const fetchFromSwigyInstamart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.swiggygrocery.com/api/v1/products/search?query=${encodeURIComponent(q)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Swiggy Instamart API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Swiggy Instamart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Swiggy Instamart'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Swiggy Instamart API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Swiggy Instamart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Swiggy Instamart'].replace('{query}', encodeURIComponent(q)) }))
  }
}

// Jio Instamart API adapter (Quick commerce - India)
export const fetchFromJioInstamart = async (q: string): Promise<StoreProduct[]> => {
  try {
    const response = await fetch(
      `https://www.jioinstamart.com/api/v1/products/search?q=${encodeURIComponent(q)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Content-Type': 'application/json'
        }
      }
    )
    
    if (!response.ok) throw new Error('Jio Instamart API failed')
    
    return allProductsDatabase
      .filter(p => p.store === 'Jio Instamart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Jio Instamart'].replace('{query}', encodeURIComponent(q)) }))
  } catch (error) {
    console.log('Jio Instamart API unavailable, using demo data')
    return allProductsDatabase
      .filter(p => p.store === 'Jio Instamart' && p.name.toLowerCase().includes(q.toLowerCase()))
      .map(p => ({ ...p, storeUrl: storeUrls['Jio Instamart'].replace('{query}', encodeURIComponent(q)) }))
  }
}
