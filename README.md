# LavaCakeSwap (TESTNET ONLY)

![LavaCakeSwap Logo Placeholder](assets/lavacake_logo.png)

**WARNING: THIS PROJECT IS FOR TESTNET USE ONLY. DO NOT USE MAINNET OR REAL FUNDS. AN INDEPENDENT SECURITY AUDIT AND LEGAL REVIEW ARE REQUIRED PRIOR TO ANY MAINNET DEPLOYMENT.**

## Overview
LavaCakeSwap is a decentralized exchange (DEX) project designed exclusively for educational and testing purposes on various EVM-compatible testnets (BSC Testnet, Goerli, Polygon Mumbai). It provides a comprehensive, production-style implementation of a DEX, including a modern frontend and a full suite of smart contracts, all configured for a simulated environment.

Our goal is to offer a safe and controlled platform for developers, students, and DeFi enthusiasts to:
- Understand the mechanics of Automated Market Makers (AMMs).
- Experiment with token swapping and liquidity provision.
- Explore yield farming concepts.
- Learn about smart contract development and deployment on testnets.

## Features

### Frontend
- **Tech Stack**: Next.js (latest), React, TypeScript, Tailwind CSS.
- **Responsive UI**: Optimized for desktop and mobile devices.
- **Key Pages**: Home, Swap, Liquidity (Add/Remove), Farms/Staking (Demo), Launchpad/IFO (Demo), NFTs (Demo), Analytics, Docs/FAQ, Settings, Admin (Testnet-only), User Dashboard, Transaction History.
- **Wallet Integration**: MetaMask & WalletConnect integration, configured for Testnets only.
- **Prominent Warnings**: Clear UI banners and messages indicating "TESTNET MODE — DO NOT USE MAINNET".

### Smart Contracts (Testnet-only)
- **UniswapV2/PancakeSwap Style**: Implementation of Factory, Router, and Pair contracts.
- **ERC20 Mock Token**: `LavaToken` for testing purposes.
- **WETH Mock**: Wrapped Ether contract for testnet interactions.
- **Configurable Fees**: Swap fees and `feeRecipient` address (set to a `TEST_MULTISIG_PLACEHOLDER`).
- **Security Best Practices**: Includes `require` checks, reentrancy considerations, and a focus on audited-style code.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/lavacakeswap/lavacakeswap.github.io.git # Placeholder for actual repo
cd lavacakeswap.github.io
```

### 2. Smart Contract Setup (Testnet)
Navigate to the `contracts` directory:
```bash
cd contracts
npm install
```

**Configuration:**
Create a `.env` file in the `contracts` directory based on `.env.example`:
```
PRIVATE_KEY_TESTNET="YOUR_TESTNET_PRIVATE_KEY" # Private key of an account with testnet funds
BSCSCAN_API_KEY="YOUR_BSCSCAN_API_KEY" # Optional, for contract verification
ETHERSCAN_API_KEY="YOUR_ETHERSCAN_API_KEY" # Optional, for contract verification
POLYGONSCAN_API_KEY="YOUR_POLYGONSCAN_API_KEY" # Optional, for contract verification
```

**Compile Contracts:**
```bash
npx hardhat compile
```

**Deploy to Testnet:**
To deploy to a testnet (e.g., BSC Testnet), run:
```bash
npx hardhat run scripts/deploy/deployLavaSwap.js --network bscTestnet
```
*(Replace `bscTestnet` with `goerli` or `polygonMumbai` for other networks.)*

**IMPORTANT: Changing `feeRecipient`**
The default `feeRecipient` is `0xTEST_MULTISIG_PLACEHOLDER`. To change this, you will need to call the `setFeeTo` function on the deployed `UniswapV2Factory` contract from the `feeToSetter` address. It is highly recommended to use a Testnet multisig address (e.g., Gnosis Safe) for this role.

### 3. Frontend Setup
Navigate to the `frontend` directory:
```bash
cd ../frontend
npm install
```

**Configuration:**
Create a `.env.local` file in the `frontend` directory based on `.env.example` (if provided, otherwise create manually):
```
NEXT_PUBLIC_PROJECT_ID="YOUR_WALLETCONNECT_PROJECT_ID" # Get one from cloud.walletconnect.com
```

**Run the Frontend:**
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

## Security & Audits

**THIS PROJECT IS FOR TESTNET USE ONLY.**

Before any consideration for Mainnet deployment, the following steps are **ABSOLUTELY REQUIRED**:
1.  **Independent Third-Party Security Audit**: A comprehensive audit by a reputable blockchain security firm.
2.  **Legal Review**: Ensure compliance with all relevant regulations.
3.  **Secure Multisig Treasury**: Implement a robust multisig setup for all critical contract roles (e.g., `feeTo`, `owner`).
4.  **Extensive Fuzzing & Static Analysis**: Utilize tools like Slither, Mythril, and advanced fuzzing techniques.
5.  **Bug Bounty Program**: Establish a program to incentivize security researchers.
6.  **Timelock Implementation**: For critical operations, implement a Timelock contract to introduce a delay before execution.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.

## License
MIT License (Placeholder - actual license to be determined)

## Contact
For questions or support, please open an issue on GitHub.

