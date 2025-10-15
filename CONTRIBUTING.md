# Contributing to LavaCakeSwap

We welcome contributions to the LavaCakeSwap project! This document outlines the guidelines for contributing to ensure a smooth and collaborative development process.

## How to Contribute

1.  **Fork the Repository**: Start by forking the `lavacakeswap/lavacakeswap.github.io` repository to your GitHub account.
2.  **Clone Your Fork**: Clone your forked repository to your local machine:
    ```bash
    git clone https://github.com/YOUR_USERNAME/lavacakeswap.github.io.git
    cd lavacakeswap.github.io
    ```
3.  **Create a New Branch**: Create a new branch for your feature or bug fix. Use a descriptive name (e.g., `feature/add-swap-ui`, `bugfix/fix-slippage-calc`).
    ```bash
    git checkout -b feature/your-feature-name
    ```
4.  **Make Your Changes**: Implement your changes, ensuring they adhere to the project's coding standards and requirements.
5.  **Test Your Changes**: Run existing tests and add new ones if necessary to cover your changes.
    -   For smart contracts: `cd contracts && npx hardhat test`
    -   For frontend: (Ensure local Hardhat node is running via `docker-compose up hardhat` or `npx hardhat node` in `contracts` dir) `cd frontend && npm run dev` and manually test features.
6.  **Commit Your Changes**: Write clear and concise commit messages.
    ```bash
    git commit -m "feat: Add new swap UI component"
    ```
7.  **Push to Your Fork**: Push your local branch to your forked repository on GitHub.
    ```bash
    git push origin feature/your-feature-name
    ```
8.  **Open a Pull Request**: Go to the original `lavacakeswap/lavacakeswap.github.io` repository on GitHub and open a new Pull Request from your forked branch. Provide a detailed description of your changes.

## Coding Standards

### Smart Contracts
-   Follow Solidity best practices and security guidelines.
-   Ensure comprehensive test coverage for all new features and bug fixes.
-   Add NatSpec comments for all public functions and events.
-   Use `require` statements for input validation and state checks.

### Frontend
-   Adhere to Next.js, React, and TypeScript best practices.
-   Maintain a consistent code style (e.g., using Prettier).
-   Ensure responsiveness and accessibility.
-   Use Tailwind CSS for styling.

## Reporting Bugs
If you find a bug, please open an issue on the GitHub repository. Provide as much detail as possible, including:
-   A clear and concise description of the bug.
-   Steps to reproduce the behavior.
-   Expected behavior.
-   Screenshots or error messages (if applicable).
-   Your environment (browser, operating system, wallet).

## Feature Requests
We welcome ideas for new features! Please open an issue to propose new features. Describe the feature, its potential benefits, and any relevant use cases.

## Security Vulnerabilities
If you discover a security vulnerability, please refer to our `SECURITY.md` for responsible disclosure guidelines.

Thank you for contributing to LavaCakeSwap!
