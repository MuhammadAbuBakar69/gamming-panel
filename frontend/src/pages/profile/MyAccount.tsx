import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'

export default function MyAccount() {
  const { profile } = useAuth()
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: profile?.full_name || 'Sherry',
    username: profile?.email?.split('@')[0] || 'DrDoom616',
    phone: '+599*********42',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Update profile:', formData)
  }

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-white">My Account</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Profile Section */}
        <section className="bg-[#151A23] rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Profile</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Full name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 text-white text-sm placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9]"
                placeholder="Sherry"
              />
            </div>
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 text-white text-sm placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9]"
                placeholder="DrDoom616"
              />
            </div>
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Phone number</label>
              <input
                type="text"
                value={formData.phone}
                disabled
                className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 text-[#7D8CA3] text-sm cursor-not-allowed"
              />
            </div>
          </div>
        </section>

        {/* Change Password Section */}
        <section className="bg-[#151A23] rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Change Password</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Enter current password</label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 pr-10 text-white text-sm placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9]"
                  placeholder="Enter your current password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] hover:text-white"
                >
                  {showCurrentPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Create new password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 pr-10 text-white text-sm placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9]"
                  placeholder="Enter your new password"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] hover:text-white"
                >
                  {showNewPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-[#7D8CA3] text-xs mb-2">Confirm new password</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full bg-[#1C2333] border border-[#2D3748] rounded-lg px-4 py-2.5 text-white text-sm placeholder-[#7D8CA3] focus:outline-none focus:border-[#0EA5E9]"
                placeholder="Confirm your new password"
              />
            </div>
          </div>
        </section>

        <button
          type="submit"
          className="w-full py-3 rounded-xl text-white font-medium"
          style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
        >
          Save changes
        </button>
      </form>
    </div>
  )
}
