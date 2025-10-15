'use client'

import { Sprout, TrendingUp } from 'lucide-react'

const DEMO_FARMS = [
  { pair: 'LAVA-ETH', apr: '45.2%', tvl: '$0', earned: '0.00', staked: '0.00' },
  { pair: 'LAVA-USDT', apr: '38.7%', tvl: '$0', earned: '0.00', staked: '0.00' },
  { pair: 'ETH-USDT', apr: '25.1%', tvl: '$0', earned: '0.00', staked: '0.00' },
]

export default function FarmsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Farms</h1>
        <p className="text-gray-400">Stake LP tokens to earn LAVA rewards</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Total Value Locked" value="$0.00" icon={<TrendingUp className="w-6 h-6" />} />
        <StatCard label="Your Staked" value="$0.00" icon={<Sprout className="w-6 h-6" />} />
        <StatCard label="LAVA Earned" value="0.00 LAVA" icon={<Sprout className="w-6 h-6" />} />
      </div>

      {/* Farms List */}
      <div className="space-y-4">
        {DEMO_FARMS.map((farm) => (
          <FarmCard key={farm.pair} {...farm} />
        ))}
      </div>

      {/* Info */}
      <div className="mt-8 p-6 bg-orange-900/20 border border-orange-700/50 rounded-lg">
        <h3 className="font-bold mb-2 text-orange-400">⚠️ Testnet Demo</h3>
        <p className="text-sm text-gray-300">
          This is a demonstration of farming functionality. In a real deployment, you would stake LP tokens and earn real LAVA rewards. All APRs and values shown are for demo purposes only.
        </p>
      </div>
    </div>
  )
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <div className="text-orange-400">{icon}</div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}

function FarmCard({ pair, apr, tvl, earned, staked }: { pair: string; apr: string; tvl: string; earned: string; staked: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-800 rounded-full flex items-center justify-center">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold">{pair}</h3>
            <p className="text-sm text-gray-400">LP Token</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
          <div>
            <p className="text-gray-400 text-xs mb-1">APR</p>
            <p className="font-bold text-green-400">{apr}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs mb-1">TVL</p>
            <p className="font-bold">{tvl}</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs mb-1">Earned</p>
            <p className="font-bold">{earned} LAVA</p>
          </div>
          <div>
            <p className="text-gray-400 text-xs mb-1">Staked</p>
            <p className="font-bold">{staked}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
            Stake
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm">
            Harvest
          </button>
        </div>
      </div>
    </div>
  )
}

