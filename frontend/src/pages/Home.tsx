import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight, FiSearch } from 'react-icons/fi'
import { FaBitcoin, FaEthereum } from 'react-icons/fa'
import { SiTether, SiDogecoin, SiLitecoin, SiRipple } from 'react-icons/si'
import { gamesApi } from '../lib/api'

// Types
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
  { id: 'live', name: 'Live Dealers', icon: '🎲' },
  { id: 'table', name: 'Table Games', icon: '♠️' },
  { id: 'new', name: 'New Releases', icon: '🆕' },
]

// Crypto icons for deposit bar
const cryptoIcons = [
  { icon: <FaBitcoin className="text-[#F7931A]" />, name: 'BTC' },
  { icon: <FaEthereum className="text-[#627EEA]" />, name: 'ETH' },
  { icon: <span className="text-white text-xs font-bold">X</span>, name: 'X' },
  { icon: <SiTether className="text-[#26A17B]" />, name: 'USDT' },
  { icon: <span className="text-[#F0B90B] text-xs font-bold">S</span>, name: 'SOL' },
  { icon: <SiDogecoin className="text-[#C2A633]" />, name: 'DOGE' },
  { icon: <SiLitecoin className="text-[#345D9D]" />, name: 'LTC' },
  { icon: <SiRipple className="text-[#0085C0]" />, name: 'XRP' },
]

// Sports categories
const sportsCategories = [
  { name: 'SOCCER', icon: '⚽' },
  { name: 'TENNIS', icon: '🎾' },
  { name: 'CRICKET', icon: '🏏' },
  { name: 'VOLLEYBALL', icon: '🏐' },
  { name: 'BASKETBALL', icon: '🏀' },
  { name: 'ICE HOCKEY', icon: '🏒' },
]

// Game providers
const gameProviders = [
  { name: 'PRAGMATIC PLAY', games: 478 },
  { name: 'HACKSAW', games: 113 },
  { name: 'ENDORPHINA', games: 188 },
  { name: 'BGAMING', games: 170 },
  { name: 'PLATIPUS', games: 166 },
  { name: 'BELATRA', games: 111 },
]

// Leaderboard data from Figma
const leaderboardData = [
  { game: 'Money Pot', icon: '💰', player: 'Lu*******', bet: '$0.40', coin: 'BTC', mult: '5.50x', payout: '$2.20' },
  { game: 'Lady Wolf Moon Megaways', icon: '🐺', player: 'Si*****', bet: '$0.60', coin: 'ETH', mult: '1.33x', payout: '$0.80' },
  { game: 'Fortune Coins', icon: '🪙', player: 'Bo**********', bet: '$0.20', coin: 'USDT', mult: '4.00x', payout: '$0.80' },
  { game: 'Fortune Coins', icon: '🪙', player: 'Bo**********', bet: '$0.20', coin: 'BTC', mult: '3.00x', payout: '$0.60' },
  { game: 'Super Golden Dragon Inferno', icon: '🐉', player: 'Lyn*', bet: '$3.75', coin: 'ETH', mult: '1.76x', payout: '$6.60' },
  { game: 'AirBoss', icon: '✈️', player: 'Pi****', bet: '$0.50', coin: 'DOGE', mult: '1.68x', payout: '$0.84' },
  { game: 'West Town', icon: '🤠', player: 'Pl****', bet: '$0.18', coin: 'LTC', mult: '1.11x', payout: '$0.20' },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('lobby')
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
  const slotGamesData = games.slice(6, 12)
  const newGamesData = games.slice(12, 18).map(g => ({ ...g, isNew: true }))

  return (
    <div className="space-y-5">
      {/* Hero Banner - matching Figma with trees and cat */}
      <div className="relative rounded-2xl overflow-hidden h-[180px]" style={{ background: 'linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)' }}>
        {/* Background forest/trees effect */}
        <div className="absolute inset-0" style={{ backgroundImage: 'url(https://i.ibb.co/3yhkVxL/hero-bg.png)', backgroundSize: 'cover', opacity: 0.6 }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E17]/90 via-[#0A0E17]/50 to-transparent" />
        
        <div className="relative z-10 p-6 h-full flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to Cryptino</h1>
          <p className="text-gray-400 text-sm mb-4">Get first deposit 150% bonus up to 3000 EUR</p>
          <Link 
            to="/signup"
            className="inline-block px-5 py-2 rounded-lg text-white text-sm font-medium w-fit"
            style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
          >
            Register Now
          </Link>
        </div>
        
        {/* Cat mascot on right side */}
        <div className="absolute right-4 bottom-0 h-[160px]">
          <img src="https://i.ibb.co/0jZKQpW/cat-mascot.png" alt="Mascot" className="h-full object-contain" />
        </div>
        
        {/* Decorative coins */}
        <div className="absolute right-32 top-4">
          <img src="https://i.ibb.co/Qf4Jd9M/coins.png" alt="Coins" className="w-16 h-16 object-contain" />
        </div>
      </div>

      {/* Deposit Now Bar */}
      <div className="flex items-center justify-between bg-[#151A23] rounded-xl px-4 py-3">
        <div className="flex items-center gap-4">
          <span className="text-[#7D8CA3] text-sm">Want to play? Deposit now</span>
          <div className="flex items-center gap-2">
            {cryptoIcons.map((c, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-[#1C2333] flex items-center justify-center cursor-pointer hover:bg-[#252D3D] transition-colors">
                {c.icon}
              </div>
            ))}
          </div>
        </div>
        <button 
          className="px-5 py-2 rounded-lg text-white text-sm font-medium"
          style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
        >
          Deposit
        </button>
      </div>

      {/* VIP Club & Mission Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/vip" className="bg-[#151A23] hover:bg-[#1C2333] rounded-xl p-4 flex items-center gap-4 transition-colors">
          <div className="w-16 h-16 flex items-center justify-center">
            <img src="https://i.ibb.co/F4vfGxQ/vip-badge.png" alt="VIP" className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-white font-bold">VIP Club</h3>
            <p className="text-[#7D8CA3] text-xs">Exclusive perks. Elite access. VIP only</p>
          </div>
        </Link>
        <Link to="/challenges" className="bg-[#151A23] hover:bg-[#1C2333] rounded-xl p-4 flex items-center gap-4 transition-colors">
          <div className="w-16 h-16 flex items-center justify-center">
            <img src="https://i.ibb.co/jR1m5Xr/mission-badge.png" alt="Mission" className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-white font-bold">Mission</h3>
            <p className="text-[#7D8CA3] text-xs">Rewarding loyalty with premium experiences.</p>
          </div>
        </Link>
      </div>

      {/* Category Icons - 4 big icons matching Figma */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { name: 'Casino', icon: 'https://i.ibb.co/VvMQKnH/casino-icon.png', path: '/casino', color: 'from-pink-500 to-purple-600' },
          { name: 'Sports', icon: 'https://i.ibb.co/mcK9dR5/sports-icon.png', path: '/sports', color: 'from-green-500 to-teal-600' },
          { name: 'Live Casino', icon: 'https://i.ibb.co/gFPJqxG/live-casino-icon.png', path: '/casino', color: 'from-red-500 to-orange-500' },
          { name: 'Mini Games', icon: 'https://i.ibb.co/xfz1N6C/minigames-icon.png', path: '/casino', color: 'from-blue-500 to-cyan-500' },
        ].map((item) => (
          <Link key={item.name} to={item.path} className="bg-[#151A23] hover:bg-[#1C2333] rounded-xl p-4 text-center transition-colors group">
            <div className="w-16 h-16 mx-auto mb-2">
              <img src={item.icon} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-white text-sm font-medium">{item.name}</span>
          </Link>
        ))}
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('lobby')}
          className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'lobby' 
              ? 'bg-[#22C55E] text-white' 
              : 'bg-[#151A23] text-[#7D8CA3] hover:bg-[#1C2333] hover:text-white'
          }`}
        >
          🏠 Lobby
        </button>
        {categoryTabs.slice(1).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === tab.id 
                ? 'bg-[#22C55E] text-white' 
                : 'bg-[#151A23] text-[#7D8CA3] hover:bg-[#1C2333] hover:text-white'
            }`}
          >
            {tab.icon} {tab.name}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="pl-9 pr-4 py-2 bg-[#151A23] rounded-lg text-white text-sm placeholder-[#7D8CA3] focus:outline-none w-32"
            />
          </div>
          <select className="px-3 py-2 bg-[#151A23] rounded-lg text-[#7D8CA3] text-sm focus:outline-none">
            <option>Providers</option>
          </select>
        </div>
      </div>

      {/* Cryptino Original Section */}
      {loading ? (
        <LoadingSection />
      ) : (
        <>
          <GameSection title="Cryptino Original" icon="⭐" games={originalGames} />
          <GameSection title="Slot Games" icon="🎰" games={slotGamesData} />
        </>
      )}

      {/* No Crypto Banner */}
      <div className="bg-[#151A23] rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white font-medium">No Crypto? No Problem!</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💳</span>
            <span className="w-10 h-6 bg-[#1A1F6C] rounded flex items-center justify-center text-white text-[10px] font-bold">VISA</span>
            <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#EB001B] to-[#F79E1B] flex items-center justify-center">
              <span className="text-xs">●●</span>
            </span>
          </div>
        </div>
        <button className="px-5 py-2 rounded-lg text-white text-sm font-medium" style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}>
          Buy Crypto
        </button>
      </div>

      {/* Live Sports Section */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold flex items-center gap-2">
            <span className="text-green-500">🔴</span> Live Sports
          </h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-white text-xs font-medium" style={{ background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)' }}>
              Place Bet
            </button>
            <span className="text-[#0EA5E9] text-xs cursor-pointer">See All Live</span>
          </div>
        </div>
        {/* Sports tabs */}
        <div className="flex gap-2 mb-3 overflow-x-auto">
          {['Football', 'Tennis', 'Basketball', 'Ice Hockey', 'CS2', 'Dota 2', 'LoL', 'eFootball', 'Volleyball', 'Cricket', 'Table Tennis'].map((sport, i) => (
            <button key={sport} className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${i === 0 ? 'bg-[#22C55E] text-white' : 'bg-[#151A23] text-[#7D8CA3] hover:bg-[#1C2333]'}`}>
              {sport}
            </button>
          ))}
        </div>
        {/* Match cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { league: 'Championship of Bulgaria, 1 league', team1: 'POFC Botev Vratsa', team2: 'Septemvri Sofia', score1: 1, score2: 2, odds: ['1.06', '2.25', '2.07'] },
            { league: 'Ukraine, Premier League', team1: 'Kryvyi Rihsky', team2: 'Oleksandr Kyiv', score1: 0, score2: 0, odds: ['12.20', '5.97', '1.20'] },
            { league: 'Championship of Uzbekistan, Super league', team1: 'Bunyodkor FK Urgench', team2: 'Nasof', score1: 0, score2: 0, odds: ['', '', ''] },
            { league: 'Championship of Latvia, Virsliga', team1: 'FC Metta', team2: 'Liepaja', score1: 0, score2: 0, odds: ['25.00', '13.46', '1.05'] },
          ].map((match, i) => (
            <div key={i} className="bg-[#151A23] rounded-xl p-3">
              <div className="text-[10px] text-[#7D8CA3] mb-2 truncate">{match.league}</div>
              <div className="space-y-1 mb-2">
                <div className="flex justify-between items-center">
                  <span className="text-white text-xs">{match.team1}</span>
                  <span className="text-white text-xs font-bold">{match.score1}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white text-xs">{match.team2}</span>
                  <span className="text-white text-xs font-bold">{match.score2}</span>
                </div>
              </div>
              <div className="flex gap-1">
                {match.odds.map((odd, j) => (
                  <button key={j} className="flex-1 py-1.5 bg-[#1C2333] hover:bg-[#252D3D] text-white text-xs rounded transition-colors">
                    {odd || '-'}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sports Categories - Responsive */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold">🏆 Sports</h2>
          <NavArrows />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {sportsCategories.map((sport, i) => {
            const sportGradients = [
              'from-green-600 to-emerald-800',
              'from-yellow-500 to-orange-700',
              'from-blue-600 to-indigo-800',
              'from-purple-600 to-pink-800',
              'from-orange-500 to-red-700',
              'from-cyan-500 to-blue-800',
            ]
            return (
              <Link key={sport.name} to="/sports" className={`relative rounded-xl overflow-hidden aspect-square group bg-gradient-to-br ${sportGradients[i % sportGradients.length]}`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-50">
                  <span className="text-5xl">{sport.icon}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-3 left-0 right-0 text-center text-white text-sm font-bold">{sport.name}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Live Wins - Using real game images */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold flex items-center gap-2">🎉 Live Wins</h2>
          <NavArrows />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {(loading ? [...Array(8)] : games.slice(0, 8)).map((game, i) => {
            const multipliers = ['43x', '12x', '8x', '156x', '34x', '21x', '67x', '89x']
            const players = ['Ev**y', 'Lu**', 'Ma**', 'Al**', 'Jo**', 'Sa**', 'Mi**', 'Da**']
            const gradients = [
              'from-purple-600 to-indigo-800',
              'from-blue-600 to-cyan-800',
              'from-emerald-600 to-teal-800',
              'from-orange-500 to-red-700',
              'from-pink-500 to-purple-700',
              'from-amber-500 to-orange-700',
              'from-cyan-500 to-blue-700',
              'from-rose-500 to-pink-700',
            ]
            
            if (loading) {
              return (
                <div key={i} className="flex-shrink-0 w-28 aspect-[3/4] rounded-xl bg-[#151A23] animate-pulse" />
              )
            }
            
            return (
              <div key={game.id} className="flex-shrink-0 w-28 relative rounded-xl overflow-hidden">
                <div className="w-full aspect-[3/4] relative">
                  {game.thumbnail ? (
                    <img src={game.thumbnail} alt={game.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}>
                      <span className="text-4xl opacity-50">🎰</span>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-2">
                  <p className="text-white text-[10px] font-medium truncate">{game.name}</p>
                  <p className="text-[#7D8CA3] text-[8px]">{players[i % players.length]}</p>
                  <p className="text-green-500 text-[10px] font-bold">{multipliers[i % multipliers.length]}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* New Games */}
      {!loading && <GameSection title="New" icon="🆕" games={newGamesData} />}

      {/* Promotions */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold">🎁 Promotions</h2>
          <NavArrows />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <PromotionCard 
            title="CASINO WELCOME BONUS"
            subtitle="100 FreeSpins - WAGER FREE"
            gradient="from-purple-600/30 to-blue-600/20"
            border="border-purple-500/20"
          />
          <PromotionCard 
            title="SPORTS WELCOME BONUS"
            subtitle="Get 100% of the first bet amount back if the bet is lost"
            gradient="from-green-600/30 to-teal-600/20"
            border="border-green-500/20"
          />
          <PromotionCard 
            title="NBA PLAYOFFS CASHBACK"
            subtitle="NBA Playoffs: 10% Cashback on Lost Bets"
            gradient="from-orange-600/30 to-yellow-600/20"
            border="border-orange-500/20"
          />
        </div>
      </section>

      {/* Game Providers - Responsive */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold">🎮 Game Providers</h2>
          <div className="flex items-center gap-2">
            <span className="text-[#0EA5E9] text-xs cursor-pointer">All &gt;</span>
            <NavArrows />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {gameProviders.map((provider) => (
            <div key={provider.name} className="bg-[#151A23] hover:bg-[#1C2333] rounded-xl p-4 text-center cursor-pointer transition-colors">
              <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                <span className="text-2xl">🎮</span>
              </div>
              <h3 className="text-white text-xs font-bold truncate">{provider.name}</h3>
              <p className="text-[#0EA5E9] text-[10px] mt-1">{provider.games} Games</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leaderboard */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-bold">Leaderboard</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-[#1C2333] text-white text-xs rounded-lg">Recent Winners</button>
            <button className="px-3 py-1.5 text-[#7D8CA3] text-xs rounded-lg hover:bg-[#1C2333]">Top Winners</button>
          </div>
        </div>
        <div className="bg-[#151A23] rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1C2333]">
                <th className="text-left text-[#7D8CA3] text-[10px] font-medium py-3 px-4">GAME</th>
                <th className="text-left text-[#7D8CA3] text-[10px] font-medium py-3 px-4">PLAYER</th>
                <th className="text-left text-[#7D8CA3] text-[10px] font-medium py-3 px-4">BET AMOUNT</th>
                <th className="text-left text-[#7D8CA3] text-[10px] font-medium py-3 px-4">MULTIPLIER</th>
                <th className="text-right text-[#7D8CA3] text-[10px] font-medium py-3 px-4">PAYOUT</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((entry, i) => (
                <tr key={i} className="border-b border-[#1C2333]/50 hover:bg-[#1C2333] transition-colors">
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2">
                      <span>{entry.icon}</span>
                      <span className="text-white text-xs">{entry.game}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-[#7D8CA3] text-xs">{entry.player}</td>
                  <td className="py-2.5 px-4">
                    <span className="text-white text-xs">{entry.bet}</span>
                    <span className="ml-1 text-[#F7931A]">●</span>
                  </td>
                  <td className="py-2.5 px-4 text-white text-xs">{entry.mult}</td>
                  <td className="py-2.5 px-4 text-right">
                    <span className="text-green-500 text-xs font-medium">{entry.payout}</span>
                    <span className="ml-1 text-[#F7931A]">●</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

// Game Section Component - Responsive
function GameSection({ title, icon, games }: { title: string; icon: string; games: Game[] }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white font-bold flex items-center gap-2">
          <span>{icon}</span> {title}
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-[#0EA5E9] text-xs cursor-pointer">All &gt;</span>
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
  const [hovered, setHovered] = useState(false)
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
      className="relative rounded-xl overflow-hidden cursor-pointer group transform transition-all duration-200 hover:scale-105 hover:z-10 shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {game.isHot && (
          <span className="absolute top-2 right-2 px-2 py-0.5 bg-red-500 text-white text-[9px] font-bold rounded">HOT</span>
        )}
        {game.isNew && !game.isHot && (
          <span className="absolute top-2 right-2 px-2 py-0.5 bg-green-500 text-white text-[9px] font-bold rounded">NEW</span>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-white font-bold text-xs leading-tight line-clamp-2">{game.name}</h3>
          <p className="text-[#9CA3AF] text-[10px] mt-1 uppercase">{game.provider}</p>
        </div>

        {hovered && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <button className="px-5 py-2 text-white text-sm font-semibold rounded-lg shadow-lg" style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}>
              Play Now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Promotion Card
function PromotionCard({ title, subtitle, gradient, border }: { title: string; subtitle: string; gradient: string; border: string }) {
  return (
    <div className={`bg-gradient-to-br ${gradient} rounded-xl p-4 border ${border}`}>
      <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
      <p className="text-[#7D8CA3] text-xs mb-3">{subtitle}</p>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 bg-[#1C2333] text-white text-xs rounded-lg hover:bg-[#252D3D]">Read More</button>
        <button className="px-3 py-1.5 text-white text-xs rounded-lg" style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}>Get Bonus</button>
      </div>
    </div>
  )
}

// Navigation Arrows
function NavArrows() {
  return (
    <div className="flex gap-1">
      <button className="p-1.5 rounded-lg bg-[#151A23] hover:bg-[#1C2333] text-[#7D8CA3]">
        <FiChevronLeft className="w-4 h-4" />
      </button>
      <button className="p-1.5 rounded-lg bg-[#151A23] hover:bg-[#1C2333] text-[#7D8CA3]">
        <FiChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}
