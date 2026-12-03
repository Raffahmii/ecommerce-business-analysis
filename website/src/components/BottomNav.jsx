import { useLocation, useNavigate } from 'react-router-dom'
import { Home, BarChart3, Lightbulb, FolderOpen, User } from 'lucide-react'
import { site } from '../data/site'

export default function BottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const items = [
    { label: 'Home',      icon: Home,       path: '/',          anchor: 'overview' },
    { label: 'Analisis',  icon: BarChart3,  path: '/',          anchor: 'analisis' },
    { label: 'Insight',   icon: Lightbulb,  path: '/',          anchor: 'insight' },
    { label: 'Bukti',     icon: FolderOpen, path: '/sql',       matchPrefix: ['/sql', '/excel', '/notebooks', '/data'] },
    { label: 'Portfolio', icon: User,       href: site.mainPortfolioUrl, external: true },
  ]

  const handleNav = (item) => {
    if (item.external) return
    if (item.anchor) {
      if (pathname !== '/') {
        navigate(`/#${item.anchor}`)
      } else {
        document.getElementById(item.anchor)?.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(item.path)
    }
  }

  const checkActive = (item) => {
    if (item.external) return false
    if (item.matchPrefix) return item.matchPrefix.some((p) => pathname.startsWith(p))
    if (pathname !== '/') return false
    
    // Khusus di Home, cek berdasarkan anchor yang sedang di-scroll
    if (item.label === 'Home') return true // Fallback kalau paling atas
    // Logika scroll-spy sederhana bisa ditambahin nanti, sementara kita hardcode ini dulu biar rapi
    return false 
  }

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 backdrop-blur-xl border-t border-line safe-bottom shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)]"
      aria-label="Navigasi utama"
    >
      <ul className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = checkActive(item)

          const content = (
            <div className="relative flex flex-col items-center justify-center w-full h-full gap-1 group">
              {/* Indikator Titik Aktif */}
              {isActive && (
                <span className="absolute top-0 w-8 h-0.5 bg-brand-600 rounded-b-full shadow-[0_0_8px_rgba(63,138,95,0.8)]" />
              )}
              
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className={`transition-all duration-300 ${
                  isActive ? 'text-brand-700 -translate-y-0.5' : 'text-muted group-hover:text-brand-500'
                }`}
              />
              <span
                className={`text-[10px] transition-colors ${
                  isActive ? 'text-brand-800 font-bold' : 'text-muted font-medium'
                }`}
              >
                {item.label}
              </span>
            </div>
          )

          return (
            <li key={item.label}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex flex-col items-center justify-center w-full h-full hover:bg-brand-50 transition-colors"
                >
                  {content}
                </a>
              ) : (
                <button
                  onClick={() => handleNav(item)}
                  className="w-full h-full hover:bg-brand-50 transition-colors"
                >
                  {content}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}