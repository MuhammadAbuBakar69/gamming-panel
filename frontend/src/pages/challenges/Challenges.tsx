import { useState } from 'react'
import { SiBitcoinsv } from 'react-icons/si'

interface Challenge {
  id: string
  name: string
  provider: string
  multiplier: string
  minBet: number
  reward: number
  image: string
  creator: string
}

const challenges: Challenge[] = [
  { id: '1', name: 'STELLAR', provider: 'ORBITAL', multiplier: '7,500x', minBet: 2.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=250&fit=crop', creator: 'Bitlion' },
  { id: '2', name: 'SHOOTING GALAXY', provider: 'MASCOT GAMING', multiplier: '10,000x', minBet: 5.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=250&fit=crop', creator: 'Bitlion' },
  { id: '3', name: 'ASTRO', provider: 'ORBITAL', multiplier: '1,750x', minBet: 1.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=300&h=250&fit=crop', creator: 'Bitlion' },
  { id: '4', name: 'DRAGON\'S CRASH', provider: 'BGAMING', multiplier: '5,000x', minBet: 0.50, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=250&fit=crop', creator: 'Bitlion' },
  { id: '5', name: 'TRIPLE CASH OR CRASH', provider: 'BETSOFT GAMING', multiplier: '2,500x', minBet: 1.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&h=250&fit=crop', creator: 'Bitlion' },
  { id: '6', name: 'SWEET BONANZA 1000', provider: 'PRAGMATIC PLAY', multiplier: '7,500x', minBet: 2.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1563941433-b6a094db1719?w=300&h=400&fit=crop', creator: 'Bitlion' },
  { id: '7', name: 'LE VIKING', provider: 'HACKSAW GAMING', multiplier: '10,000x', minBet: 5.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=300&h=400&fit=crop', creator: 'Bitlion' },
  { id: '8', name: 'GATES OF OLYMPUS 1000', provider: 'PRAGMATIC PLAY', multiplier: '1,750x', minBet: 1.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=300&h=400&fit=crop', creator: 'Bitlion' },
  { id: '9', name: 'DUEL AT DAWN', provider: 'HACKSAW GAMING', multiplier: '5,000x', minBet: 0.50, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1596731497977-f4f7d14bcc75?w=300&h=400&fit=crop', creator: 'Bitlion' },
  { id: '10', name: 'WANTED DEAD OR A WILD', provider: 'HACKSAW GAMING', multiplier: '2,500x', minBet: 1.00, reward: 600.00000000, image: 'https://images.unsplash.com/photo-1436891620584-47fd0e565afb?w=300&h=400&fit=crop', creator: 'Bitlion' },
]

export default function Challenges() {
  const [activeTab, setActiveTab] = useState<'live' | 'finished' | 'completed'>('live')

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-white">Challenges</h1>
        <div className="flex gap-1 bg-[#151A23] rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('live')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'live' 
                ? 'bg-[#0EA5E9] text-white' 
                : 'text-[#7D8CA3] hover:text-white'
            }`}
          >
            Live
          </button>
          <button 
            onClick={() => setActiveTab('finished')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'finished' 
                ? 'bg-[#0EA5E9] text-white' 
                : 'text-[#7D8CA3] hover:text-white'
            }`}
          >
            Finished
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'completed' 
                ? 'bg-[#0EA5E9] text-white' 
                : 'text-[#7D8CA3] hover:text-white'
            }`}
          >
            My Completed
          </button>
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-5 gap-3">
        {challenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>

      {/* Show More */}
      <div className="flex justify-center">
        <button className="flex items-center gap-2 px-4 py-2 text-[#7D8CA3] hover:text-white text-sm transition-colors">
          <span>Show More</span>
          <span>↓</span>
        </button>
      </div>
    </div>
  )
}

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <div className="bg-[#151A23] rounded-lg overflow-hidden hover:ring-1 hover:ring-[#0EA5E9]/50 transition-all group">
      {/* Game Image */}
      <div className="aspect-[4/3] relative">
        <img 
          src={challenge.image} 
          alt={challenge.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        {/* Game Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-2">
          <h3 className="text-white font-medium text-xs leading-tight">{challenge.name}</h3>
          <p className="text-[#7D8CA3] text-[10px] mt-0.5">{challenge.provider}</p>
        </div>
      </div>

      {/* Challenge Details */}
      <div className="p-3 space-y-2">
        {/* Multiplier and Bet */}
        <p className="text-[#7D8CA3] text-[10px]">
          First to hit <span className="text-white font-medium">{challenge.multiplier}</span> with min <span className="text-white font-medium">${challenge.minBet.toFixed(2)}</span> bet
        </p>

        {/* Reward */}
        <div>
          <p className="text-[#7D8CA3] text-[10px] mb-0.5">Reward</p>
          <div className="flex items-center gap-1">
            <SiBitcoinsv className="w-3 h-3 text-[#F7931A]" />
            <span className="text-white font-medium text-xs">{challenge.reward.toFixed(8)}</span>
          </div>
        </div>

        {/* Creator */}
        <div>
          <p className="text-[#7D8CA3] text-[10px] mb-0.5">Creator</p>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[8px]">
              🦁
            </div>
            <span className="text-[#0EA5E9] text-xs font-medium">{challenge.creator}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
