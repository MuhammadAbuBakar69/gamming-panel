import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  FiMenu, 
  FiSearch, 
  FiBell, 
  FiUser, 
  FiLogOut, 
  FiSettings,
  FiCreditCard
} from 'react-icons/fi'
import { IoGameControllerOutline, IoFootballOutline } from 'react-icons/io5'
import { useAuth } from '../../hooks/useAuth'

interface NavbarProps {
  onMenuClick: () => void
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { user, profile, signOut, loading } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  const isActive = (path: string) => location.pathname.startsWith(path)

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-[#0D1117] z-50 border-b border-[#1E2530]">
      <div className="flex items-center justify-between h-full px-4">
        {/* Left: Menu + Logo + Nav */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="p-2 hover:bg-white/5 rounded-lg lg:hidden text-white"
          >
            <FiMenu className="w-5 h-5" />
          </button>
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5">
            <span className="text-lg font-bold tracking-tight text-white">
              CRYP<span className="text-[#F7931A]">TINO</span>
            </span>
            <span className="text-[#F7931A] text-lg">●</span>
          </Link>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 ml-4">
            <Link 
              to="/casino" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/casino') 
                  ? 'bg-[#1C2333] text-white' 
                  : 'text-[#7D8CA3] hover:bg-[#1C2333]/50 hover:text-white'
              }`}
            >
              <IoGameControllerOutline className="w-4 h-4" />
              <span>Casino</span>
            </Link>
            <Link 
              to="/sports" 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/sports') 
                  ? 'bg-[#1C2333] text-white' 
                  : 'text-[#7D8CA3] hover:bg-[#1C2333]/50 hover:text-white'
              }`}
            >
              <IoFootballOutline className="w-4 h-4" />
              <span>Sports</span>
            </Link>
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {loading ? (
            <div className="w-8 h-8 rounded-full bg-[#1C2333] animate-pulse" />
          ) : user ? (
            <>
              {/* Deposit Button */}
              <Link 
                to="/deposit"
                className="hidden sm:flex items-center px-4 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)' }}
              >
                Deposit
              </Link>

              {/* Balance Display */}
              <div className="hidden sm:flex items-center gap-1.5 bg-[#1C2333] px-3 py-2 rounded-lg">
                <span className="text-[#F7931A] text-sm font-medium">●</span>
                <span className="text-white text-sm font-medium">$5125120.00</span>
              </div>

              {/* Search */}
              <button className="p-2 hover:bg-[#1C2333] rounded-lg text-[#7D8CA3] hover:text-white transition-colors">
                <FiSearch className="w-5 h-5" />
              </button>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-[#1C2333] rounded-lg text-[#7D8CA3] hover:text-white transition-colors">
                <FiBell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Avatar */}
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 hover:bg-[#1C2333] rounded-lg"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    {profile?.avatar_url ? (
                      <img 
                        src={profile.avatar_url} 
                        alt={profile.full_name || ''} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FiUser className="w-4 h-4 text-white" />
                    )}
                  </div>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-12 w-56 bg-[#1C2333] rounded-xl shadow-lg border border-[#2D3748] overflow-hidden">
                    <div className="p-4 border-b border-[#2D3748]">
                      <p className="font-semibold text-white">{profile?.full_name || user.email?.split('@')[0]}</p>
                      <p className="text-sm text-[#7D8CA3]">{user.email}</p>
                    </div>
                    <nav className="p-2">
                      <Link 
                        to="/profile" 
                        className="flex items-center gap-3 px-3 py-2 hover:bg-[#2D3748] rounded-lg text-[#7D8CA3] hover:text-white"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <FiUser className="w-4 h-4" />
                        My Account
                      </Link>
                      <Link 
                        to="/wallet" 
                        className="flex items-center gap-3 px-3 py-2 hover:bg-[#2D3748] rounded-lg text-[#7D8CA3] hover:text-white"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <FiCreditCard className="w-4 h-4" />
                        Wallet
                      </Link>
                      <Link 
                        to="/profile/bonus" 
                        className="flex items-center gap-3 px-3 py-2 hover:bg-[#2D3748] rounded-lg text-[#7D8CA3] hover:text-white"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <FiBell className="w-4 h-4" />
                        Bonuses
                      </Link>
                      {profile?.role === 'admin' && (
                        <Link 
                          to="/admin" 
                          className="flex items-center gap-3 px-3 py-2 hover:bg-[#2D3748] rounded-lg text-[#0EA5E9]"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <FiSettings className="w-4 h-4" />
                          Admin Panel
                        </Link>
                      )}
                    </nav>
                    <div className="p-2 border-t border-[#2D3748]">
                      <button 
                        onClick={handleSignOut}
                        className="flex items-center gap-3 px-3 py-2 hover:bg-[#2D3748] rounded-lg w-full text-left text-red-400"
                      >
                        <FiLogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="px-4 py-2 text-sm font-medium text-[#7D8CA3] hover:text-white transition-colors"
              >
                Log In
              </Link>
              <Link 
                to="/signup" 
                className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
