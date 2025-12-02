import { useState, useEffect } from 'react'
import { FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { IoGridOutline } from 'react-icons/io5'
import { gamesApi } from '../../lib/api'

interface Game {
  id: string
  name: string
  provider: string
  category: string
  thumbnail: string
  isHot?: boolean
  isNew?: boolean
}

// Category tabs matching Figma
const categoryTabs = [
  { id: 'lobby', name: 'Lobby', icon: '🏠' },
  { id: 'originals', name: 'Cryptino Original', icon: '⭐' },
  { id: 'slots', name: 'Slot Games', icon: '🎰' },
  { id: 'new', name: 'New Releases', icon: '🆕' },
  { id: 'table', name: 'Table Games', icon: '♠️' },
  { id: 'live', name: 'Live Dealers', icon: '🎲' },
]

// Game providers from Figma
const gameProviders = [
  { name: 'PRAGMATIC PLAY', games: 478 },
  { name: 'HACKSAW', games: 113 },
  { name: 'ENDORPHINA', games: 188 },
  { name: 'BGAMING', games: 170 },
  { name: 'PLATIPUS', games: 166 },
  { name: 'BELATRA', games: 111 },
]

export default function Casino() {
  const [activeTab, setActiveTab] = useState('lobby')
  const [search, setSearch] = useState('')
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch games from API
  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true)
        const response = await gamesApi.getAll()
        if (response.data && response.data.games) {
          setGames(response.data.games)
        }
      } catch (error) {
        console.error('Failed to fetch games:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchGames()
  }, [])

  // Get different sections of games
  const originalGames = games.slice(0, 6)
  const slotGames = games.slice(6, 12)
  const newGames = games.slice(12, 18).map(g => ({ ...g, isNew: true }))
  const crashGames = games.slice(18, 24)
  const liveGames = games.slice(24, 30)
  const popularGames = games.slice(30, 36)

  return (
    <div className="space-y-5">
      {/* Hero Banners - Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Aviator Banner */}
        <div className="relative rounded-xl overflow-hidden h-32 bg-gradient-to-br from-red-600 to-orange-500">
          <div className="absolute top-2 left-2">
            <span className="px-2 py-0.5 bg-[#22C55E] text-white text-[10px] font-medium rounded">⚡ Crash</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl">✈️</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-xl font-bold text-white">AVIATOR</h3>
            <p className="text-white/80 text-[10px]">SKY'S THE LIMIT!</p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-black/50 text-white text-[10px] rounded">SPRIBE</span>
          </div>
        </div>

        {/* Dragon Bonus Banner */}
        <div className="relative rounded-xl overflow-hidden h-32 bg-gradient-to-br from-purple-600 to-blue-600">
          <div className="absolute top-2 left-2 flex gap-1">
            <span className="px-2 py-0.5 bg-amber-500 text-black text-[10px] font-medium rounded">🎁 Promotion</span>
            <span className="px-2 py-0.5 bg-[#22C55E] text-white text-[10px] font-medium rounded">New</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl">🐉</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-white/80 text-[10px] font-medium">DRAGON BONUS</p>
            <h3 className="text-sm font-bold text-white">MORE CASH, NEW BONUS GAME!</h3>
            <div className="mt-1 flex items-center gap-1">
              <span className="px-2 py-0.5 bg-amber-400 text-black text-[10px] font-bold rounded">800,000 USD</span>
              <span className="text-amber-400 text-[10px] font-bold">500,000 FS</span>
            </div>
          </div>
        </div>

        {/* Tournament Banner */}
        <div className="relative rounded-xl overflow-hidden h-32 bg-gradient-to-br from-amber-600 to-yellow-500">
          <div className="absolute top-2 left-2">
            <span className="px-2 py-0.5 bg-purple-600 text-white text-[10px] font-medium rounded">🏆 Tournament</span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl">🏆</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-2xl font-bold text-white">$2,000,000</h3>
            <p className="text-white font-medium text-sm">DROPS&WINS!</p>
            <span className="text-white/60 text-[10px]">PRAGMATIC PLAY</span>
          </div>
        </div>
      </div>

      {/* Category Tabs - Scrollable on mobile */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === tab.id 
                ? 'bg-[#22C55E] text-white' 
                : 'bg-[#151A23] hover:bg-[#1C2333] text-[#7D8CA3]'
            }`}
          >
            <span>{tab.icon}</span> {tab.name}
          </button>
        ))}
        
        {/* Search */}
        <div className="relative ml-auto">
          <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7D8CA3] w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 bg-[#151A23] border border-[#1C2333] rounded-lg text-white placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9] text-xs w-28"
          />
        </div>

        {/* Providers Dropdown */}
        <select className="px-3 py-1.5 bg-[#151A23] border border-[#1C2333] rounded-lg text-[#7D8CA3] focus:outline-none text-xs cursor-pointer">
          <option>Providers</option>
          {gameProviders.map((p) => (
            <option key={p.name} value={p.name}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Cryptino Original Section */}
      {loading ? (
        <LoadingSection />
      ) : (
        <>
          <GameSection title="Cryptino Original" icon="⭐" games={originalGames} />
          <GameSection title="Slot Games" icon="🎰" games={slotGames} />
          <GameSection title="New" icon="🆕" games={newGames} />
        </>
      )}

      {/* Game Providers Section - Responsive */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <IoGridOutline className="w-4 h-4" /> Game Providers
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-[#0EA5E9] text-xs cursor-pointer hover:underline">All &gt;</span>
            <NavArrows />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {gameProviders.map((provider) => (
            <div 
              key={provider.name}
              className="bg-[#151A23] hover:bg-[#1C2333] rounded-xl p-4 text-center cursor-pointer transition-all"
            >
              <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                <span className="text-2xl">🎮</span>
              </div>
              <h3 className="text-white text-xs font-bold truncate">{provider.name}</h3>
              <p className="text-[#0EA5E9] text-[10px] mt-1">{provider.games} Games</p>
            </div>
          ))}
        </div>
      </section>

      {/* Crash Games Section */}
      {!loading && (
        <>
          <GameSection title="Crash" icon="🚀" games={crashGames} />
          <GameSection title="Live Casino" icon="🎲" games={liveGames} />
          <GameSection title="Popular Games" icon="⭐" games={popularGames} />
        </>
      )}
    </div>
  )
}

// Game Section Component - Responsive grid
function GameSection({ title, icon, games }: { title: string; icon: string; games: Game[] }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <span>{icon}</span> {title}
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-[#0EA5E9] text-xs cursor-pointer hover:underline">All &gt;</span>
          <NavArrows />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  )
}

// Navigation Arrows
function NavArrows() {
  return (
    <div className="flex gap-1">
      <button className="p-1 rounded bg-[#151A23] hover:bg-[#1C2333] transition-colors">
        <FiChevronLeft className="w-3 h-3 text-[#7D8CA3]" />
      </button>
      <button className="p-1 rounded bg-[#151A23] hover:bg-[#1C2333] transition-colors">
        <FiChevronRight className="w-3 h-3 text-[#7D8CA3]" />
      </button>
    </div>
  )
}

// Loading Section Component
function LoadingSection() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="aspect-[3/4] rounded-xl bg-[#151A23] animate-pulse" />
      ))}
    </div>
  )
}

// Game Card Component with real images or gradient fallback
function GameCard({ game }: { game: Game }) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)
  
  // Generate unique gradient based on game id for fallback
  const gradients = [
    'from-violet-600 via-purple-600 to-indigo-700',
    'from-sky-500 via-blue-600 to-indigo-700',
    'from-emerald-500 via-green-600 to-teal-700',
    'from-orange-500 via-amber-500 to-yellow-600',
    'from-pink-500 via-rose-500 to-red-600',
    'from-fuchsia-500 via-purple-600 to-violet-700',
    'from-cyan-400 via-sky-500 to-blue-600',
    'from-lime-500 via-green-500 to-emerald-600',
  ]
  const gradientIndex = parseInt(game.id) % gradients.length
  const gradient = gradients[gradientIndex]
  
  // Game category icons for fallback
  const getCategoryIcon = () => {
    if (game.category === 'live') return '🎲'
    if (game.category === 'crash') return '🚀'
    if (game.category === 'slots') return '🍒'
    if (game.name.toLowerCase().includes('dragon')) return '🐉'
    if (game.name.toLowerCase().includes('wolf')) return '🐺'
    if (game.name.toLowerCase().includes('gold')) return '👑'
    if (game.name.toLowerCase().includes('bonanza')) return '💎'
    return '🎰'
  }

  const hasValidImage = game.thumbnail && !imageError

  return (
    <div 
      className="group relative rounded-xl overflow-hidden cursor-pointer transform transition-all duration-200 hover:scale-105 hover:z-10 shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] relative">
        {/* Real Image or Gradient Fallback */}
        {hasValidImage ? (
          <img 
            src={game.thumbnail} 
            alt={game.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
            <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
            <div className="absolute bottom-10 left-2 w-16 h-16 bg-white/10 rounded-full blur-lg" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl drop-shadow-lg">{getCategoryIcon()}</span>
            </div>
          </>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {/* Hot/New Badge */}
        {game.isHot && (
          <div className="absolute top-2 right-2">
            <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-bold rounded">HOT</span>
          </div>
        )}
        {game.isNew && !game.isHot && (
          <div className="absolute top-2 right-2">
            <span className="px-2 py-0.5 bg-[#22C55E] text-white text-[9px] font-bold rounded">NEW</span>
          </div>
        )}
        
        {/* Game Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-white font-bold text-xs leading-tight line-clamp-2">{game.name}</h3>
          <p className="text-[#9CA3AF] text-[10px] mt-1 uppercase">{game.provider}</p>
        </div>

        {/* Hover Play Button */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity">
            <button className="px-5 py-2 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-semibold rounded-lg text-sm transition-all shadow-lg">
              Play Now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
