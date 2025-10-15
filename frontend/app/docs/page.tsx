'use client'

import { Book, HelpCircle, Shield, Code, AlertTriangle } from 'lucide-react'

export default function DocsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Documentation</h1>
        <p className="text-gray-400">Learn how to use LavaCakeSwap and understand DeFi concepts</p>
      </div>

      {/* Warning */}
      <div className="mb-8 p-6 bg-red-900/20 border border-red-700/50 rounded-lg flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-bold text-red-400 mb-2">⚠️ TESTNET ONLY</h3>
          <p className="text-sm text-gray-300">
            LavaCakeSwap is a Testnet-only demonstration project. <strong>DO NOT use this with Mainnet or real funds.</strong> All contracts and interfaces are designed for educational purposes and testing on testnets like BSC Testnet, Goerli, and Polygon Mumbai.
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <QuickLinkCard
          icon={<Book className="w-8 h-8" />}
          title="Getting Started"
          description="Learn how to connect your wallet and start using LavaCakeSwap"
        />
        <QuickLinkCard
          icon={<HelpCircle className="w-8 h-8" />}
          title="FAQ"
          description="Frequently asked questions about swaps, liquidity, and farming"
        />
        <QuickLinkCard
          icon={<Shield className="w-8 h-8" />}
          title="Security"
          description="Understand our security practices and audit requirements"
        />
        <QuickLinkCard
          icon={<Code className="w-8 h-8" />}
          title="Smart Contracts"
          description="View our open-source smart contract code and documentation"
        />
      </div>

      {/* FAQ Section */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

        <FAQItem
          question="What is LavaCakeSwap?"
          answer="LavaCakeSwap is a Testnet-only decentralized exchange (DEX) built for educational purposes. It implements a UniswapV2-style automated market maker (AMM) that allows users to swap tokens, provide liquidity, and earn rewards on test networks."
        />

        <FAQItem
          question="Which networks are supported?"
          answer="LavaCakeSwap supports BSC Testnet, Goerli (Ethereum Testnet), and Polygon Mumbai. These are test networks that use test tokens with no real value. You can get test tokens from faucets for each network."
        />

        <FAQItem
          question="How do I get testnet tokens?"
          answer="You can obtain testnet tokens from various faucets: BSC Testnet faucet (testnet.bnbchain.org/faucet-smart), Goerli faucet (goerlifaucet.com), and Polygon Mumbai faucet (faucet.polygon.technology). These tokens have no real value and are used for testing only."
        />

        <FAQItem
          question="How does swapping work?"
          answer="Swaps use an automated market maker (AMM) model. Instead of order books, liquidity is provided by users in pools. Prices are determined by the ratio of tokens in each pool using the constant product formula (x * y = k). A 0.3% fee is charged on each swap."
        />

        <FAQItem
          question="What is liquidity provision?"
          answer="Liquidity providers add equal values of two tokens to a pool and receive LP (Liquidity Provider) tokens in return. These LP tokens represent their share of the pool and can be redeemed for the underlying tokens plus a portion of trading fees."
        />

        <FAQItem
          question="What is impermanent loss?"
          answer="Impermanent loss occurs when the price ratio of tokens in a pool changes compared to when you deposited them. The loss is 'impermanent' because it only becomes permanent when you withdraw. It's called this because if prices return to the original ratio, the loss disappears."
        />

        <FAQItem
          question="How do farms work?"
          answer="Farms allow you to stake LP tokens to earn additional LAVA token rewards. This incentivizes users to provide liquidity to specific pairs. APR (Annual Percentage Rate) varies based on the amount staked and rewards allocated to each farm."
        />

        <FAQItem
          question="Is this safe to use with real money?"
          answer="NO! LavaCakeSwap is TESTNET ONLY. Never connect to Mainnet or use real funds. This project is for educational and testing purposes only. Before any Mainnet deployment, a comprehensive third-party security audit would be required."
        />

        <FAQItem
          question="Where can I view the smart contracts?"
          answer="All smart contracts are open-source and available in the project repository. The contracts implement UniswapV2-style Factory, Router, and Pair contracts with configurable fees and security best practices."
        />

        <FAQItem
          question="How are fees distributed?"
          answer="A 0.3% fee is charged on each swap. Of this, 0.25% goes to liquidity providers proportional to their pool share, and 0.05% can be directed to a protocol fee recipient (feeTo address). For testnet, this is set to a placeholder address."
        />
      </div>

      {/* Additional Resources */}
      <div className="mt-12 p-6 bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl border border-gray-700">
        <h3 className="text-2xl font-bold mb-4">Additional Resources</h3>
        <ul className="space-y-3 text-gray-300">
          <li>• <a href="#" className="text-orange-400 hover:text-orange-300">GitHub Repository</a> - View the source code</li>
          <li>• <a href="#" className="text-orange-400 hover:text-orange-300">Whitepaper</a> - Read about the protocol design</li>
          <li>• <a href="#" className="text-orange-400 hover:text-orange-300">Security Checklist</a> - Understand our security measures</li>
          <li>• <a href="#" className="text-orange-400 hover:text-orange-300">Deployment Guide</a> - Learn how to deploy your own instance</li>
        </ul>
      </div>
    </div>
  )
}

function QuickLinkCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700 hover:border-orange-500/50 transition-all cursor-pointer">
      <div className="text-orange-400 mb-3">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-700">
      <h3 className="text-lg font-bold mb-2 text-orange-400">{question}</h3>
      <p className="text-gray-300 text-sm leading-relaxed">{answer}</p>
    </div>
  )
}

