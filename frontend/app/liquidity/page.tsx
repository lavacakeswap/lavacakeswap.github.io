'use client'

import { useState } from 'react'
import { Plus, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function LiquidityPage() {
  const [mode, setMode] = useState<'list' | 'add' | 'remove'>('list')
  const [tokenA, setTokenA] = useState('ETH')
  const [tokenB, setTokenB] = useState('LAVA')
  const [amountA, setAmountA] = useState('')
  const [amountB, setAmountB] = useState('')

  if (mode === 'add') {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-2xl p-6 border border-gray-700 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setMode('list')}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold">Add Liquidity</h1>
          </div>

          {/* Token A */}
          <div className="bg-gray-900/50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Token A</span>
              <span className="text-gray-400 text-sm">Balance: 0.0</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                placeholder="0.0"
                value={amountA}
                onChange={(e) => setAmountA(e.target.value)}
                className="flex-1 bg-transparent text-2xl font-bold outline-none"
              />
              <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-bold transition-colors">
                {tokenA}
              </button>
            </div>
          </div>

          {/* Plus Icon */}
          <div className="flex justify-center my-2">
            <Plus className="w-6 h-6 text-gray-400" />
          </div>

          {/* Token B */}
          <div className="bg-gray-900/50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Token B</span>
              <span className="text-gray-400 text-sm">Balance: 0.0</span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                placeholder="0.0"
                value={amountB}
                onChange={(e) => setAmountB(e.target.value)}
                className="flex-1 bg-transparent text-2xl font-bold outline-none"
              />
              <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg font-bold transition-colors">
                {tokenB}
              </button>
            </div>
          </div>

          {/* Pool Info */}
          {amountA && amountB && (
            <div className="bg-gray-900/30 rounded-lg p-4 mb-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Price</span>
                <span>1 {tokenA} = 100 {tokenB}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Share of Pool</span>
                <span>0.01%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">LP Tokens to Receive</span>
                <span>~10.00</span>
              </div>
            </div>
          )}

          {/* Add Button */}
          <button
            onClick={() => alert('Add liquidity functionality would connect to smart contracts.')}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-orange-500/50"
          >
            {amountA && amountB ? 'Add Liquidity' : 'Enter amounts'}
          </button>

          {/* Info */}
          <div className="mt-4 p-3 bg-blue-900/20 border border-blue-700/50 rounded-lg text-xs text-gray-300">
            💡 By adding liquidity, you'll earn 0.25% of all trades on this pair proportional to your share of the pool.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Your Liquidity</h1>
        <button
          onClick={() => setMode('add')}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-orange-500/50 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add Liquidity
        </button>
      </div>

      {/* Empty State */}
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-2xl p-12 border border-gray-700 text-center">
        <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <Plus className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">No liquidity found</h2>
        <p className="text-gray-400 mb-6">
          Don't see a pool you joined? Import it or create a new position.
        </p>
        <button
          onClick={() => setMode('add')}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Add Liquidity
        </button>
      </div>

      {/* Info Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-3 text-orange-400">What is Liquidity?</h3>
          <p className="text-gray-400 text-sm mb-4">
            Liquidity providers earn fees from trades in their pool. When you add liquidity, you receive LP tokens representing your share.
          </p>
          <Link href="/docs" className="text-orange-400 hover:text-orange-300 text-sm font-semibold">
            Learn more →
          </Link>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-3 text-orange-400">Impermanent Loss</h3>
          <p className="text-gray-400 text-sm mb-4">
            When token prices change, the value of your position may differ from holding tokens. This is called impermanent loss.
          </p>
          <Link href="/docs" className="text-orange-400 hover:text-orange-300 text-sm font-semibold">
            Learn more →
          </Link>
        </div>
      </div>
    </div>
  )
}

