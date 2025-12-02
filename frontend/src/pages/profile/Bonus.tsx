import { FiLock, FiGift } from 'react-icons/fi'

const rewards = [
  { type: 'WELCOME BONUS', description: 'Get welcome bonus', locked: false, color: 'text-[#0EA5E9]' },
  { type: 'DAILY BONUS', description: 'Get daily bonus', locked: true, color: 'text-[#3B82F6]' },
  { type: 'WEEKLY BONUS', description: 'Get weekly bonus', locked: true, color: 'text-[#F59E0B]' },
  { type: 'MONTHLY BONUS', description: 'Get monthly bonus', locked: true, color: 'text-[#EF4444]' },
]

export default function Bonus() {
  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-white">Bonus</h1>

      {/* VIP Progress */}
      <div className="bg-[#151A23] rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white text-sm font-medium">Your VIP Progress</h3>
          <span className="text-white text-sm font-semibold">35.5%</span>
        </div>
        <div className="w-full bg-[#1C2333] rounded-full h-1.5 mb-1">
          <div className="h-1.5 rounded-full" style={{ width: '35.5%', background: 'linear-gradient(90deg, #0EA5E9, #3B82F6)' }} />
        </div>
        <p className="text-[#7D8CA3] text-xs">Unranked</p>
      </div>

      {/* No Bonuses */}
      <div className="bg-[#151A23] rounded-xl p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-3 text-[#7D8CA3]">
          <FiGift className="w-full h-full" />
        </div>
        <h3 className="text-white font-semibold mb-1">No Bonuses Found</h3>
        <p className="text-[#7D8CA3] text-sm">There are no active bonuses available</p>
      </div>

      {/* Rewards */}
      <section>
        <h3 className="text-white font-semibold mb-3">Rewards</h3>
        <div className="grid grid-cols-4 gap-3">
          {rewards.map((reward) => (
            <div key={reward.type} className="bg-[#151A23] rounded-xl p-3 text-center">
              <h4 className={`font-bold text-[10px] mb-3 ${reward.color}`}>{reward.type}</h4>
              <div className="w-16 h-16 mx-auto mb-3 rounded-xl bg-[#1C2333] flex items-center justify-center">
                <span className="text-3xl">{reward.locked ? '🎁' : '🎁'}</span>
              </div>
              <p className="text-[#7D8CA3] text-[10px] mb-3">{reward.description}</p>
              {reward.locked ? (
                <button className="w-full bg-[#1C2333] text-[#7D8CA3] py-2 rounded-lg text-xs flex items-center justify-center gap-1 cursor-not-allowed">
                  <FiLock className="w-3 h-3" />
                  Locked
                </button>
              ) : (
                <button 
                  className="w-full py-2 rounded-lg text-white text-xs font-medium"
                  style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
                >
                  Get Bonus
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
