import { useState } from 'react'
import { FiCalendar, FiChevronDown } from 'react-icons/fi'

export default function Transactions() {
  const [dateFrom, setDateFrom] = useState('06/05/2025')
  const [dateTo, setDateTo] = useState('08/05/2025')
  const [type, setType] = useState('All')

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-white">Transactions</h1>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-[#7D8CA3] text-xs mb-2">Period from</label>
          <div className="relative">
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] w-4 h-4" />
            <input
              type="text"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-32 bg-[#1C2333] border border-[#2D3748] rounded-lg pl-9 pr-3 py-2 text-white text-sm focus:outline-none focus:border-[#0EA5E9]"
            />
          </div>
        </div>
        <div>
          <label className="block text-[#7D8CA3] text-xs mb-2">Period to</label>
          <div className="relative">
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] w-4 h-4" />
            <input
              type="text"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-32 bg-[#1C2333] border border-[#2D3748] rounded-lg pl-9 pr-3 py-2 text-white text-sm focus:outline-none focus:border-[#0EA5E9]"
            />
          </div>
        </div>
        <div>
          <label className="block text-[#7D8CA3] text-xs mb-2">Transaction type</label>
          <div className="relative">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-28 bg-[#1C2333] border border-[#2D3748] rounded-lg px-3 py-2 text-white text-sm appearance-none focus:outline-none focus:border-[#0EA5E9]"
            >
              <option>All</option>
              <option>Deposit</option>
              <option>Withdraw</option>
              <option>Bet</option>
              <option>Win</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D8CA3] w-3 h-3 pointer-events-none" />
          </div>
        </div>
        <button 
          className="px-6 py-2 rounded-lg text-white text-sm font-medium"
          style={{ background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)' }}
        >
          Filter
        </button>
      </div>

      {/* Empty State */}
      <div className="bg-[#151A23] rounded-xl p-12 text-center">
        <div className="w-16 h-16 mx-auto mb-4 text-[#7D8CA3]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <circle cx="12" cy="12" r="2" />
            <path d="M6 12h.01M18 12h.01" />
          </svg>
        </div>
        <h3 className="text-white font-semibold mb-1">You don't have any transactions.</h3>
        <p className="text-[#7D8CA3] text-sm">Explore our exciting offers and start your journey today.</p>
      </div>
    </div>
  )
}
