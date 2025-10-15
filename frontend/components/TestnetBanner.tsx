'use client'

import { AlertTriangle } from 'lucide-react'

export function TestnetBanner() {
  return (
    <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white py-3 px-4 text-center font-bold flex items-center justify-center gap-2 shadow-lg">
      <AlertTriangle className="w-5 h-5 animate-pulse" />
      <span>⚠️ TESTNET MODE — DO NOT USE MAINNET OR REAL FUNDS ⚠️</span>
      <AlertTriangle className="w-5 h-5 animate-pulse" />
    </div>
  )
}

