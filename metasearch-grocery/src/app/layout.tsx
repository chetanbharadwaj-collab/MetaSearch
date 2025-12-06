import '../styles/globals.css'
import BrandLogo from '../components/BrandLogo'

export const metadata = {
  title: 'MetaSearch Grocery',
  description: 'Compare grocery prices across online stores'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50" style={{backgroundAttachment: 'fixed'}}>
          {/* Premium Navbar */}
          <header className="navbar bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-2xl text-white sticky top-0 z-50 border-b border-blue-700/30 backdrop-blur-sm">
            <div className="flex-1 px-4 md:px-8">
              <BrandLogo />
            </div>
            <div className="flex-none gap-2 md:gap-4 px-4 md:px-8">
              <a href="/" className="btn btn-ghost btn-sm md:btn-md text-white hover:bg-blue-700 border-0 rounded-lg transition-all">
                <span className="hidden md:inline">🏠</span> Home
              </a>
              <a href="/compare" className="btn btn-ghost btn-sm md:btn-md text-white hover:bg-blue-700 border-0 rounded-lg transition-all">
                <span className="hidden md:inline">📊</span> Compare
              </a>
              <a href="/favorites" className="btn btn-ghost btn-sm md:btn-md text-white hover:bg-blue-700 border-0 rounded-lg transition-all">
                <span className="hidden md:inline">❤️</span> Favorites
              </a>
            </div>
          </header>
          <main className="p-4 md:p-10 lg:p-12">{children}</main>
          
          {/* Footer */}
          <footer className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white/80 py-8 border-t border-blue-700/30 mt-16">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <p className="text-sm">✨ MetaSearch Grocery - Compare & Save on Every Purchase</p>
              <p className="text-xs text-white/50 mt-2">© 2025 MetaSearch. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
