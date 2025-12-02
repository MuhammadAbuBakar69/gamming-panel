import { FiEdit2 } from 'react-icons/fi'

export default function Verify() {
  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-white">Account Verification</h1>

      <div className="space-y-3">
        {/* Email Verification */}
        <div className="bg-[#151A23] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-[#22C55E] rounded-full" />
            <h3 className="text-white text-sm font-medium">Email Verification</h3>
          </div>
          <span className="bg-[#22C55E]/20 text-[#22C55E] px-3 py-1 rounded-lg text-xs font-medium">
            Completed
          </span>
        </div>

        {/* Level 1 Verification */}
        <div className="bg-[#151A23] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-[#0EA5E9] rounded-full" />
            <div>
              <h3 className="text-white text-sm font-medium">Level 1 Verification: Basic Information</h3>
              <p className="text-[#7D8CA3] text-xs mt-0.5">Fill in your details for us to get to know you better.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-[#1C2333] hover:bg-[#252D3D] px-3 py-2 rounded-lg text-white text-xs transition-colors">
            <FiEdit2 className="w-3 h-3" />
            View of Update
          </button>
        </div>

        {/* Level 2 Verification */}
        <div className="bg-[#151A23] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-[#7D8CA3] rounded-full" />
            <div>
              <h3 className="text-white text-sm font-medium">Level 2 Verification: Identity Verification</h3>
              <p className="text-[#7D8CA3] text-xs mt-0.5">Upload a copy of your ID</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#1C2333] text-[#7D8CA3] px-3 py-1 rounded-lg text-xs">
              Incomplete
            </span>
            <button 
              className="px-4 py-2 rounded-lg text-white text-xs font-medium"
              style={{ background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)' }}
            >
              Verify Now
            </button>
          </div>
        </div>
      </div>

      <button 
        className="w-full py-3 rounded-xl text-white font-medium"
        style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
      >
        Save changes
      </button>
    </div>
  )
}
