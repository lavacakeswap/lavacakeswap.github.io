'use client'

import { Shield, AlertTriangle, Settings } from 'lucide-react'
import { useState } from 'react'

export default function AdminPage() {
  const [feeRecipient, setFeeRecipient] = useState('0xTEST_MULTISIG_PLACEHOLDER')

  return (
    <div className="max-w-4xl mx-auto">
      {/* Warning Banner */}
      <div className="mb-8 p-6 bg-red-900/20 border border-red-700/50 rounded-lg flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-red-400 mb-2">⚠️ TESTNET ADMIN PANEL</h3>
          <p className="text-sm text-gray-300">
            This admin panel is for <strong>TESTNET ONLY</strong>. Never use these controls on Mainnet. All fee recipients must be clearly labeled TEST placeholders or Testnet multisig addresses.
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <Shield className="w-10 h-10 text-orange-400" />
          Admin Panel
        </h1>
        <p className="text-gray-400">Testnet-only configuration and management</p>
      </div>

      <div className="space-y-6">
        {/* Fee Recipient Configuration */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-5 h-5 text-orange-400" />
            <h2 className="text-xl font-bold">Fee Recipient Address</h2>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Set the address that receives protocol fees. For testnet, this should be a TEST placeholder or a Testnet multisig address.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Current Fee Recipient</label>
              <input
                type="text"
                value={feeRecipient}
                onChange={(e) => setFeeRecipient(e.target.value)}
                className="w-full bg-gray-900/50 rounded-lg px-4 py-3 outline-none font-mono text-sm"
                placeholder="0x..."
              />
            </div>
            <button
              onClick={() => alert('This would call the setFeeTo function on the Factory contract.')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Update Fee Recipient
            </button>
          </div>
        </div>

        {/* Multisig Instructions */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Setting Up a Testnet Multisig</h2>
          <div className="space-y-4 text-sm text-gray-300">
            <p>
              For production-grade security (even on testnet), it's recommended to use a multisig wallet for the fee recipient address. Here's how to set one up:
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>Visit <a href="https://app.safe.global" target="_blank" className="text-orange-400 hover:text-orange-300">Gnosis Safe</a> and connect to your testnet (BSC Testnet, Goerli, or Polygon Mumbai)</li>
              <li>Create a new Safe with multiple signers (e.g., 2-of-3 or 3-of-5)</li>
              <li>Add trusted addresses as signers</li>
              <li>Set the confirmation threshold (number of signatures required)</li>
              <li>Copy the Safe address and paste it as the Fee Recipient above</li>
            </ol>
            <p className="text-orange-400 font-semibold">
              Why use a multisig? It prevents a single point of failure and requires multiple parties to approve fee withdrawals, enhancing security.
            </p>
          </div>
        </div>

        {/* Contract Addresses */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Deployed Contract Addresses</h2>
          <div className="space-y-3 text-sm font-mono">
            <div className="flex justify-between items-center p-3 bg-gray-900/30 rounded-lg">
              <span className="text-gray-400">Factory</span>
              <span>0x... (Deploy to see address)</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-900/30 rounded-lg">
              <span className="text-gray-400">Router</span>
              <span>0x... (Deploy to see address)</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-900/30 rounded-lg">
              <span className="text-gray-400">LAVA Token</span>
              <span>0x... (Deploy to see address)</span>
            </div>
          </div>
        </div>

        {/* Security Checklist */}
        <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Security Checklist</h2>
          <div className="space-y-2">
            <ChecklistItem checked={true} label="Smart contracts deployed on testnet only" />
            <ChecklistItem checked={true} label="Fee recipient set to TEST placeholder or testnet multisig" />
            <ChecklistItem checked={false} label="Full test suite passing" />
            <ChecklistItem checked={false} label="Static analysis completed (Slither/Mythril)" />
            <ChecklistItem checked={false} label="Third-party security audit (REQUIRED for Mainnet)" />
            <ChecklistItem checked={false} label="Bug bounty program established" />
            <ChecklistItem checked={false} label="Timelock contract deployed for governance" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ChecklistItem({ checked, label }: { checked: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-900/30 rounded-lg">
      <div className={`w-5 h-5 rounded flex items-center justify-center ${checked ? 'bg-green-500' : 'bg-gray-700'}`}>
        {checked && <span className="text-white text-xs">✓</span>}
      </div>
      <span className={checked ? 'text-gray-300' : 'text-gray-500'}>{label}</span>
    </div>
  )
}

