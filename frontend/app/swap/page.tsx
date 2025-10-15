'use client'

import { useState } from 'react'
import { ArrowDown, Settings, Info } from 'lucide-react'

export default function SwapPage() {
  const [fromToken, setFromToken] = useState('ETH')
  const [toToken, setToToken] = useState('LAVA')
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [slippage, setSlippage] = useState('0.5')

  const handleSwap = () => {
    alert('Swap functionality would connect to smart contracts on testnet. This is a demo UI.')
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-2xl p-6 border border-gray-700 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Swap</h1>
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* From Token */}
        <div className="bg-gray-900/50 rounded-xl p-4 mb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">From</span>
            <span className="text-gray-400 text-sm">Balance: 0.0</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="flex-1 bg-transparent text-2xl font-bold outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-bold transition-colors">
              {fromToken}
            </button>
          </div>
        </div>

        {/* Swap Direction Button */}
        <div className="flex justify-center -my-2 relative z-10">
          <button
            onClick={() => {
              setFromToken(toToken)
              setToToken(fromToken)
              setFromAmount(toAmount)
              setToAmount(fromAmount)
            }}
            className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition-colors"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>

        {/* To Token */}
        <div className="bg-gray-900/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">To</span>
            <span className="text-gray-400 text-sm">Balance: 0.0</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0.0"
              value={toAmount}
              onChange={(e) => setToAmount(e.target.value)}
              className="flex-1 bg-transparent text-2xl font-bold outline-none"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-bold transition-colors">
              {toToken}
            </button>
          </div>
        </div>

        {/* Swap Details */}
        {fromAmount && toAmount && (
          <div className="bg-gray-900/30 rounded-lg p-4 mb-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Price</span>
              <span>1 {fromToken} = ~100 {toToken}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Slippage Tolerance</span>
              <span>{slippage}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 flex items-center gap-1">
                Price Impact
                <Info className="w-3 h-3" />
              </span>
              <span className="text-green-400">&lt;0.01%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Minimum Received</span>
              <span>{(parseFloat(toAmount) * 0.995).toFixed(4)} {toToken}</span>
            </div>
          </div>
        )}

        {/* Swap Button */}
        <button
          onClick={handleSwap}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-orange-500/50"
        >
          {fromAmount && toAmount ? 'Swap' : 'Enter an amount'}
        </button>

        {/* Warning */}
        <div className="mt-4 p-3 bg-orange-900/20 border border-orange-700/50 rounded-lg text-xs text-gray-300">
          ⚠️ This is a Testnet-only interface. Make sure you're connected to a testnet network.
        </div>
      </div>

      {/* Info Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4">
        <InfoCard
          title="How Swaps Work"
          description="Swaps use an automated market maker (AMM) model. Prices are determined by the ratio of tokens in liquidity pools."
        />
        <InfoCard
          title="Slippage Tolerance"
          description="The maximum difference between expected and actual price. Higher slippage allows trades during volatile conditions."
        />
      </div>
    </div>
  )
}

function InfoCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
      <h3 className="font-bold mb-2 text-orange-400">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
  )
}

