'use client'

import { Github, Twitter, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-800/50 backdrop-blur-md border-t border-gray-700 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-400">LavaCakeSwap</h3>
            <p className="text-gray-400 text-sm">
              A Testnet-only decentralized exchange for learning and testing DeFi protocols.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/swap" className="hover:text-orange-400 transition-colors">Swap</a></li>
              <li><a href="/liquidity" className="hover:text-orange-400 transition-colors">Liquidity</a></li>
              <li><a href="/farms" className="hover:text-orange-400 transition-colors">Farms</a></li>
              <li><a href="/analytics" className="hover:text-orange-400 transition-colors">Analytics</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/docs" className="hover:text-orange-400 transition-colors">Documentation</a></li>
              <li><a href="/docs/faq" className="hover:text-orange-400 transition-colors">FAQ</a></li>
              <li><a href="/settings" className="hover:text-orange-400 transition-colors">Settings</a></li>
              <li><a href="/admin" className="hover:text-orange-400 transition-colors">Admin (Testnet)</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-bold mb-4">Community</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p className="mb-2">⚠️ TESTNET ONLY — This is a demonstration project. Do not use real funds. ⚠️</p>
          <p>&copy; {new Date().getFullYear()} LavaCakeSwap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

