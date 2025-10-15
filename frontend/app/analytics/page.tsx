'use client'

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, DollarSign, Activity, Users } from 'lucide-react'

// Demo data
const volumeData = [
  { date: 'Jan 1', volume: 0 },
  { date: 'Jan 2', volume: 0 },
  { date: 'Jan 3', volume: 0 },
  { date: 'Jan 4', volume: 0 },
  { date: 'Jan 5', volume: 0 },
  { date: 'Jan 6', volume: 0 },
  { date: 'Jan 7', volume: 0 },
]

const tvlData = [
  { date: 'Jan 1', tvl: 0 },
  { date: 'Jan 2', tvl: 0 },
  { date: 'Jan 3', tvl: 0 },
  { date: 'Jan 4', tvl: 0 },
  { date: 'Jan 5', tvl: 0 },
  { date: 'Jan 6', tvl: 0 },
  { date: 'Jan 7', tvl: 0 },
]

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Analytics</h1>
        <p className="text-gray-400">LavaCakeSwap protocol statistics and metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          label="Total Value Locked"
          value="$0.00"
          change="+0%"
          icon={<DollarSign className="w-6 h-6" />}
        />
        <StatCard
          label="24h Volume"
          value="$0.00"
          change="+0%"
          icon={<Activity className="w-6 h-6" />}
        />
        <StatCard
          label="Total Transactions"
          value="0"
          change="+0"
          icon={<TrendingUp className="w-6 h-6" />}
        />
        <StatCard
          label="Active Users"
          value="0"
          change="+0"
          icon={<Users className="w-6 h-6" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ChartCard title="Volume (7 days)">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={volumeData}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
              />
              <Area type="monotone" dataKey="volume" stroke="#f97316" fillOpacity={1} fill="url(#colorVolume)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="TVL (7 days)">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tvlData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
              />
              <Line type="monotone" dataKey="tvl" stroke="#f97316" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Top Pairs */}
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Top Pairs</h2>
        <div className="space-y-4">
          <PairRow pair="LAVA/ETH" volume="$0.00" tvl="$0.00" apr="45.2%" />
          <PairRow pair="LAVA/USDT" volume="$0.00" tvl="$0.00" apr="38.7%" />
          <PairRow pair="ETH/USDT" volume="$0.00" tvl="$0.00" apr="25.1%" />
        </div>
      </div>

      {/* Info */}
      <div className="mt-8 p-6 bg-blue-900/20 border border-blue-700/50 rounded-lg">
        <h3 className="font-bold mb-2 text-blue-400">📊 Demo Data</h3>
        <p className="text-sm text-gray-300">
          All analytics data shown here is for demonstration purposes only. In a production environment, this would display real-time data from the blockchain and subgraph indexers.
        </p>
      </div>
    </div>
  )
}

function StatCard({ label, value, change, icon }: { label: string; value: string; change: string; icon: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <div className="text-orange-400">{icon}</div>
      </div>
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-sm text-green-400">{change}</p>
    </div>
  )
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      {children}
    </div>
  )
}

function PairRow({ pair, volume, tvl, apr }: { pair: string; volume: string; tvl: string; apr: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-900/30 rounded-lg hover:bg-gray-900/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-800 rounded-full" />
        <span className="font-bold">{pair}</span>
      </div>
      <div className="flex gap-8 text-sm">
        <div>
          <p className="text-gray-400 text-xs">Volume</p>
          <p className="font-bold">{volume}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">TVL</p>
          <p className="font-bold">{tvl}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">APR</p>
          <p className="font-bold text-green-400">{apr}</p>
        </div>
      </div>
    </div>
  )
}

