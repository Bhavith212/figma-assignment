import React, { useState } from 'react'
import { Search, Zap, Plus, Menu } from 'lucide-react'

export default function Header() {
  const [searchValue, setSearchValue] = useState('')

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-4 sticky top-0 z-20">
      {/* Search */}
      <div className="relative flex-1 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Find influencers to collaborate with"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
        />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors">
          <Zap className="w-3.5 h-3.5" />
          Upgrade
        </button>

        <button className="flex items-center gap-1.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors">
          <Plus className="w-3.5 h-3.5" />
          Create Campaign
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-semibold text-xs cursor-pointer">
          AP
        </div>

        <button className="text-slate-500 hover:text-slate-700 p-1">
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}
