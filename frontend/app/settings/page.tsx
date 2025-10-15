'use client'

import { Settings as SettingsIcon, Sliders } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [slippage, setSlippage] = useState('0.5')
  const [deadline, setDeadline] = useState('20')

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Customize your trading experience</p>
      </div>

      <div className="space-y-6">
        {/* Slippage Tolerance */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Sliders className="w-5 h-5 text-orange-400" />
            <h2 className="text-xl font-bold">Slippage Tolerance</h2>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Set the maximum price slippage you're willing to accept for trades.
          </p>
          <div className="flex gap-2 mb-4">
            {['0.1', '0.5', '1.0'].map((value) => (
              <button
                key={value}
                onClick={() => setSlippage(value)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  slippage === value
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                }`}
              >
                {value}%
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={slippage}
              onChange={(e) => setSlippage(e.target.value)}
              className="flex-1 bg-gray-900/50 rounded-lg px-4 py-2 outline-none"
              placeholder="Custom"
            />
            <span className="text-gray-400">%</span>
          </div>
        </div>

        {/* Transaction Deadline */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon className="w-5 h-5 text-orange-400" />
            <h2 className="text-xl font-bold">Transaction Deadline</h2>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Your transaction will revert if it's pending for longer than this duration.
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="flex-1 bg-gray-900/50 rounded-lg px-4 py-2 outline-none"
            />
            <span className="text-gray-400">minutes</span>
          </div>
        </div>

        {/* Fee Display (Read-only for non-admin) */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Protocol Fees</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Swap Fee</span>
              <span className="font-semibold">0.30%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">LP Fee</span>
              <span className="font-semibold">0.25%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Protocol Fee</span>
              <span className="font-semibold">0.05%</span>
            </div>
          </div>
          <p className="text-gray-400 text-xs mt-4">
            Fee configuration is managed by the admin. Visit the Admin page if you have admin privileges.
          </p>
        </div>
      </div>
    </div>
  )
}

