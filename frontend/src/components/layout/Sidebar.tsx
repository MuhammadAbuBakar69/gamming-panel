import { Link, useLocation } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { IoGameControllerOutline, IoFootballOutline } from 'react-icons/io5'
import { 
  HiOutlineGift,
  HiOutlineTicket,
  HiOutlineStar,
  HiOutlineUsers,
  HiOutlineBookOpen
} from 'react-icons/hi'
import { BsTrophy, BsHeart, BsController } from 'react-icons/bs'

interface SidebarProps {
  isOpen: boolean
  onClose?: () => void
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const location = useLocation()

  const menuItems = [
    { label: 'Casino', path: '/casino', hasSubmenu: true, icon: IoGameControllerOutline },
    { label: 'Sports', path: '/sports', hasSubmenu: true, icon: IoFootballOutline },
    { label: 'My Bonuses', path: '/profile/bonus', icon: HiOutlineGift },
    { label: 'Promotions', path: '/promotions', icon: HiOutlineTicket },
    { label: 'Challenges', path: '/challenges', icon: BsController },
    { label: 'Tournaments', path: '/tournaments', icon: BsTrophy },
    { label: 'Loyalty', path: '/loyalty', icon: BsHeart },
    { label: 'VIP', path: '/vip', icon: HiOutlineStar },
    { label: 'Affiliate', path: '/affiliate', icon: HiOutlineUsers },
    { label: 'Blog', path: '/blog', icon: HiOutlineBookOpen },
  ]

  return (
    <aside 
      className={`
        fixed left-0 top-14 h-[calc(100vh-56px)] w-[180px] bg-[#0D1117]
        transform transition-transform duration-300 ease-in-out z-40
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        flex flex-col
      `}
    >
      {/* Wheel of Fortune & Refer a Friend */}
      <div className="p-2.5 flex gap-1.5">
        <Link 
          to="/wheel" 
          className="flex-1 rounded-lg overflow-hidden relative hover:opacity-90 transition-opacity"
          style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
        >
          <div className="py-2 px-1.5 text-center relative z-10">
            <div className="text-[7px] font-semibold text-white/80 tracking-[0.1em] uppercase">Wheel</div>
            <div className="text-[9px] font-bold text-white uppercase">of Fortune</div>
          </div>
        </Link>
        <Link 
          to="/refer" 
          className="flex-1 rounded-lg overflow-hidden relative hover:opacity-90 transition-opacity"
          style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
        >
          <div className="py-2 px-1.5 text-center relative z-10">
            <div className="text-[7px] font-semibold text-white/80 tracking-[0.1em] uppercase">Refer</div>
            <div className="text-[9px] font-bold text-white uppercase">a Friend</div>
          </div>
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-2 py-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          location.pathname.startsWith(item.path + '/')
          const Icon = item.icon
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium
                transition-all duration-200 mb-0.5
                ${isActive 
                  ? 'bg-[#1C2333] text-white' 
                  : 'text-[#7D8CA3] hover:bg-[#1C2333]/50 hover:text-white'}
              `}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1">{item.label}</span>
              {item.hasSubmenu && (
                <FiChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'rotate-90' : ''}`} />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Live Support */}
      <div className="p-2.5">
        <Link 
          to="/support" 
          className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-white text-[13px] font-medium transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
        >
          <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full" />
          <span>Live Support</span>
        </Link>
      </div>
    </aside>
  )
}
