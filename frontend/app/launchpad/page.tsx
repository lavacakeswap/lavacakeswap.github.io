'use client'

import { Rocket } from 'lucide-react'

export default function LaunchpadPage() {
  return (
    <div className="max-w-4xl mx-auto text-center py-20">
      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-800 rounded-full flex items-center justify-center mx-auto mb-6">
        <Rocket className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold mb-4">Launchpad / IFO</h1>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
        Participate in Initial Farm Offerings (IFOs) and token launches. This is a demo feature for testnet environments.
      </p>
      <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-8 border border-gray-700">
        <p className="text-gray-300">No active launchpads at the moment. Check back later!</p>
      </div>
    </div>
  )
}

