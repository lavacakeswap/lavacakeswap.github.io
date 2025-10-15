import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'
import { cookieStorage, createStorage } from 'wagmi'
import { bscTestnet, goerli, polygonMumbai, hardhat } from 'wagmi/chains'

// Get projectId from https://cloud.walletconnect.com
export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || 'YOUR_WALLETCONNECT_PROJECT_ID'

const metadata = {
  name: 'LavaCakeSwap',
  description: 'A Testnet-only DEX for swapping, liquidity, and farming',
  url: 'https://lavacakeswap.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

// Create wagmiConfig
const chains = [bscTestnet, goerli, polygonMumbai, hardhat] as const

// Optionally, configure for local Hardhat node if NEXT_PUBLIC_HARDHAT_RPC_URL is set
if (process.env.NEXT_PUBLIC_HARDHAT_RPC_URL) {
  hardhat.rpcUrls.default.http = [process.env.NEXT_PUBLIC_HARDHAT_RPC_URL];
  hardhat.rpcUrls.public.http = [process.env.NEXT_PUBLIC_HARDHAT_RPC_URL];
}
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  ssr: true,
  storage: createStorage({
    storage: cookieStorage
  }),
})

