import { useState } from 'react'
import { FiChevronDown, FiChevronUp, FiCheck, FiX } from 'react-icons/fi'
import { HiOutlineLockClosed } from 'react-icons/hi'

// VIP Levels for rewards breakdown
const vipLevels = [
  { level: 1, name: 'Bronze', color: '#CD7F32', freeSpins: 0, cashback: '5%', rakeback: '1%', wager: '$0' },
  { level: 2, name: 'Bronze', color: '#CD7F32', freeSpins: 10, cashback: '5%', rakeback: '1%', wager: '$400' },
  { level: 3, name: 'Bronze', color: '#CD7F32', freeSpins: 20, cashback: '5%', rakeback: '1%', wager: '$600' },
  { level: 4, name: 'Bronze', color: '#CD7F32', freeSpins: 30, cashback: '5%', rakeback: '1%', wager: '$800' },
]

// VIP Tiers with colors
const vipTiers = [
  { name: 'Bronze', color: '#CD7F32' },
  { name: 'Silver', color: '#C0C0C0' },
  { name: 'Gold', color: '#FFD700' },
  { name: 'Platinum', color: '#00CED1' },
  { name: 'Jade', color: '#00A86B' },
  { name: 'Sapphire', color: '#0F52BA' },
  { name: 'Ruby', color: '#E0115F' },
]

// Benefits table
const benefits = [
  { name: 'Instant Rakeback', tiers: [false, true, true, true, true, true, true] },
  { name: 'Weekly Bonus', tiers: [false, true, true, true, true, true, true] },
  { name: 'Level-Up Bonus', tiers: [false, false, true, true, true, true, true] },
  { name: 'Tier Up Bonus', tiers: [false, false, false, true, true, true, true] },
  { name: 'Monthly Bonus', tiers: [false, false, false, false, true, true, true] },
  { name: 'Bonus Increase', tiers: [false, false, false, false, false, true, true] },
  { name: 'VIP Host', tiers: [false, false, false, false, false, false, true] },
]

// Partner casinos
const partnerCasinos = ['BETFURY', 'Duelbits', 'BC.GAME', 'Stake', 'BITCASINO', 'ROLLBIT', 'ROOBET']

// FAQs
const faqs = [
  { question: 'What is the Cryptino VIP Club?', answer: 'The Cryptino VIP Club is an exclusive loyalty program designed to reward our players for their dedication and engagement. The program consists of 30 levels, each offering unique benefits and bonuses.' },
  { question: 'What are Milestone Rewards?', answer: 'Milestone Rewards are special bonuses you receive when reaching certain VIP levels. These rewards include free spins, cashback percentages, and exclusive bonuses.' },
  { question: 'What rewards do I get when I level up?', answer: 'When you level up, you receive Level-Up Bonuses, increased rakeback percentages, and access to new benefits based on your tier.' },
  { question: 'What is the Daily Bonus?', answer: 'The Daily Bonus is a reward you can claim every day based on your VIP level. Higher levels receive larger daily bonuses.' },
  { question: 'How do I level up?', answer: 'You level up by wagering on games. Every wager contributes to your VIP progress. The more you play, the faster you level up!' },
]

export default function VIP() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0)
  const userProgress = 35.5

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-xl font-semibold text-white">VIP Club</h1>

      {/* User Progress Card */}
      <div className="bg-[#151A23] rounded-xl p-5">
        <div className="flex items-center gap-6">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-lg">U</span>
            </div>
            <div>
              <h2 className="text-white font-medium text-sm">Username123</h2>
              <p className="text-[#7D8CA3] text-xs">Unranked</p>
            </div>
          </div>

          {/* Progress */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[#7D8CA3] text-xs">Your VIP Progress</span>
              <span className="text-white text-xs font-medium">{userProgress}%</span>
            </div>
            <div className="h-1.5 bg-[#1C2333] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#0EA5E9] to-[#22D3EE] rounded-full transition-all"
                style={{ width: `${userProgress}%` }}
              />
            </div>
            <p className="text-[#7D8CA3] text-xs mt-1">Unranked</p>
          </div>

          {/* VIP Badge */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 relative">
              <img 
                src="https://images.unsplash.com/photo-1639762681057-408e52192e55?w=100&h=100&fit=crop" 
                alt="VIP Badge"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <p className="text-[#7D8CA3] text-xs max-w-[200px]">Get rewarded every time you bet. Leveling up entitles you to bigger & better rewards!</p>
          </div>
        </div>
      </div>

      {/* Rewards Section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Rewards</h2>
        <div className="grid grid-cols-4 gap-3">
          {['WELCOME BONUS', 'DAILY BONUS', 'WEEKLY BONUS', 'MONTHLY BONUS'].map((bonus, i) => (
            <div 
              key={bonus}
              className={`bg-[#151A23] rounded-xl p-4 text-center ${i === 0 ? 'ring-1 ring-[#0EA5E9]' : ''}`}
            >
              <span className={`text-xs font-medium ${i === 0 ? 'text-[#0EA5E9]' : 'text-[#7D8CA3]'}`}>{bonus}</span>
              <div className="w-12 h-12 mx-auto my-3 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full flex items-center justify-center">
                <img 
                  src={`https://images.unsplash.com/photo-${i === 0 ? '1526304640581-d334cdbbf45e' : i === 1 ? '1553729459-efe14ef6055d' : i === 2 ? '1559526324-593bc073d938' : '1518546305927-5a555bb7020d'}?w=60&h=60&fit=crop`}
                  alt={bonus}
                  className="w-8 h-8 rounded-full object-cover"
                />
              </div>
              <p className="text-[#7D8CA3] text-xs mb-3">Get {bonus.toLowerCase()}</p>
              {i === 0 ? (
                <button className="w-full py-2 bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-medium rounded-lg transition-colors">
                  Get Bonus
                </button>
              ) : (
                <div className="flex items-center justify-center gap-1 text-[#7D8CA3] text-xs">
                  <HiOutlineLockClosed className="w-3 h-3" />
                  <span>Locked</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* VIP Rewards Breakdown */}
      <div className="bg-[#151A23] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-2 text-center">VIP Rewards Breakdown</h2>
        <p className="text-[#7D8CA3] text-xs mb-6 text-center">Experience an exciting adventure spanning 30 levels across 7 tiers, each delivering its own distinct and rewarding journey.</p>
        
        {/* Tier Icons */}
        <div className="flex justify-center gap-6 mb-6">
          {vipTiers.map((tier, i) => (
            <div key={tier.name} className="text-center">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-1 ${i === 0 ? 'ring-2 ring-[#0EA5E9]' : ''}`}
                style={{ backgroundColor: tier.color }}
              >
                {tier.name[0]}
              </div>
              <span className="text-[#7D8CA3] text-[10px]">{tier.name}</span>
            </div>
          ))}
        </div>

        {/* Level Cards */}
        <div className="grid grid-cols-4 gap-3">
          {vipLevels.map((level) => (
            <div key={level.level} className="bg-[#1C2333] rounded-lg p-4">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold mx-auto mb-2"
                style={{ backgroundColor: level.color }}
              >
                {level.level}
              </div>
              <h3 className="text-white font-medium text-sm text-center">Level {level.level}</h3>
              <p className="text-[#7D8CA3] text-xs text-center mb-3">{level.name}</p>
              
              <div className="space-y-2">
                <div className="bg-[#22C55E]/10 text-[#22C55E] text-xs font-medium px-2 py-1 rounded text-center">
                  {level.freeSpins} FS
                </div>
                <p className="text-[#7D8CA3] text-[10px] text-center">Level Up Bonus</p>
                
                <p className="text-white text-sm font-medium text-center">{level.cashback}</p>
                <p className="text-[#7D8CA3] text-[10px] text-center">Weekly Cashback</p>
                
                <p className="text-white text-sm font-medium text-center">{level.rakeback}</p>
                <p className="text-[#7D8CA3] text-[10px] text-center">Daily Rakeback</p>
                
                <p className="text-white text-sm font-medium text-center">{level.wager}</p>
                <p className="text-[#7D8CA3] text-[10px] text-center">Wager</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Table */}
      <div className="bg-[#151A23] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4 text-center">The Benefits</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1C2333]">
                <th className="text-left text-[#7D8CA3] text-xs py-3 px-4">VIP Rank</th>
                {vipTiers.map((tier) => (
                  <th key={tier.name} className="text-center text-[#7D8CA3] text-xs py-3 px-2">{tier.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {benefits.map((benefit, i) => (
                <tr key={i} className="border-b border-[#1C2333]/50">
                  <td className="text-white text-xs py-3 px-4">{benefit.name}</td>
                  {benefit.tiers.map((available, j) => (
                    <td key={j} className="text-center py-3 px-2">
                      {available ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0EA5E9]/20 text-[#0EA5E9]">
                          <FiCheck className="w-3 h-3" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1C2333] text-[#7D8CA3]">
                          <FiX className="w-3 h-3" />
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transfer VIP Status */}
      <div className="bg-[#151A23] rounded-xl p-6 text-center">
        <h2 className="text-lg font-semibold text-white mb-2">Do You Have A Status Somewhere Else?</h2>
        <p className="text-[#7D8CA3] text-xs mb-4">There's no need to engage in the same game twice. Through Cryptino, we'll align with your VIP Status.</p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          {partnerCasinos.map((casino) => (
            <span key={casino} className="text-[#7D8CA3] text-xs font-medium">{casino}</span>
          ))}
        </div>
        
        <div className="flex items-center justify-center gap-3">
          <span className="text-[#7D8CA3] text-xs">Transfer your</span>
          <span className="text-[#0EA5E9] font-medium text-sm">VIP Status</span>
          <span className="text-[#7D8CA3] text-lg">→</span>
          <span className="text-[#0EA5E9] font-bold">CRYPTINO</span>
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-[#151A23] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-2 text-center">VIP Club FAQs</h2>
        <p className="text-[#7D8CA3] text-xs mb-4 text-center">Find quick answers to your VIP Club related queries</p>
        
        <div className="space-y-2 max-w-2xl mx-auto">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className="bg-[#1C2333] rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-3 text-left"
              >
                <span className="text-white text-sm">{faq.question}</span>
                {expandedFaq === i ? (
                  <FiChevronUp className="w-4 h-4 text-[#0EA5E9]" />
                ) : (
                  <FiChevronDown className="w-4 h-4 text-[#7D8CA3]" />
                )}
              </button>
              {expandedFaq === i && (
                <div className="px-3 pb-3">
                  <p className="text-[#7D8CA3] text-xs">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Loyalty Program Description */}
      <div className="bg-[#151A23] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-3">Casino Loyalty Program: Join the Pack, Get Rewarded</h2>
        <div className="text-[#7D8CA3] text-xs space-y-3">
          <p>Our online crypto casino offers a Loyalty program that caters to the needs of crypto gambling players. With our crypto casino Loyalty Program you'll enjoy some of the most enticing crypto rewards you have ever seen: milestone bonuses, free spins, cash prizes, daily cashback, and more!</p>
          <p>At dcblion, we understand the importance of keeping our loyal players happy and satisfied, that's why we've designed our Loyalty Program to provide our players with the best possible rewards and benefits. Our loyalty program is available to players who consistently play at our Bitcoin casino, Ethereum casino, Doge casino, Cardano casino, or Litecoin casino.</p>
          <p>We're proud to say that our Loyalty Program is one of the best in the online crypto casino industry. Our VIP program offers a total of 30 different levels, with each level providing a unique set of prizes and rewards.</p>
          <button className="text-[#0EA5E9] hover:underline text-xs">Read more</button>
        </div>
      </div>
    </div>
  )
}
