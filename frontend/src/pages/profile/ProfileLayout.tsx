import { Link, useLocation, Outlet } from 'react-router-dom'
import { FiUser, FiShield, FiLogOut } from 'react-icons/fi'
import { HiOutlineCreditCard, HiOutlineGift } from 'react-icons/hi'
import { useAuth } from '../../hooks/useAuth'

const profileMenu = [
  { icon: FiUser, label: 'My Account', path: '/profile' },
  { icon: FiShield, label: 'Verify', path: '/profile/verify' },
  { icon: HiOutlineCreditCard, label: 'Transactions', path: '/profile/transactions' },
  { icon: HiOutlineGift, label: 'Bonus', path: '/profile/bonus' },
]

export default function ProfileLayout() {
  const { profile, signOut } = useAuth()
  const location = useLocation()

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Sidebar */}
      <div className="w-full md:w-[200px] flex-shrink-0">
        <div className="bg-[#151A23] rounded-xl p-4">
          {/* User Info */}
          <div className="text-center mb-4">
            <div className="w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden ring-2 ring-[#0EA5E9]/30">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=username123" 
                  alt="Avatar"
                  className="w-full h-full object-cover bg-gradient-to-br from-teal-400 to-blue-500"
                />
              )}
            </div>
            <h3 className="font-bold text-sm text-white flex items-center justify-center gap-1">
              {profile?.full_name || 'USERNAME123'}
              <span className="text-[#0EA5E9] text-xs">●</span>
            </h3>
            <p className="text-[10px] text-[#7D8CA3]">ID: 356251</p>
          </div>

          {/* Menu */}
          <nav className="space-y-0.5">
            {profileMenu.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                    isActive 
                      ? 'bg-[#1C2333] text-[#0EA5E9]' 
                      : 'hover:bg-[#1C2333] text-[#7D8CA3] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <button
              onClick={signOut}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg w-full hover:bg-[#1C2333] text-[#7D8CA3] hover:text-white transition-colors text-[13px]"
            >
              <FiLogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  )
}
