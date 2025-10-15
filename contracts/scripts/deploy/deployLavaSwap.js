const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy LavaToken
  const LavaToken = await ethers.getContractFactory("LavaToken");
  const lavaToken = await LavaToken.deploy(ethers.parseEther("1000000")); // 1,000,000 LAVA tokens
  await lavaToken.waitForDeployment();
  console.log("LavaToken deployed to:", lavaToken.target);

  // Deploy WETH (if not already deployed or using a mock)
  const WETH = await ethers.getContractFactory("WETH");
  const weth = await WETH.deploy();
  await weth.waitForDeployment();
  console.log("WETH deployed to:", weth.target);

  // Deploy UniswapV2Factory
  const UniswapV2Factory = await ethers.getContractFactory("UniswapV2Factory");
  // Use a placeholder for feeToSetter for Testnet
  const feeToSetter = deployer.address; // For testnet, deployer can be feeToSetter
  const factory = await UniswapV2Factory.deploy(feeToSetter);
  await factory.waitForDeployment();
  console.log("UniswapV2Factory deployed to:", factory.target);

  // Deploy UniswapV2Router02
  const UniswapV2Router02 = await ethers.getContractFactory("UniswapV2Router02");
  const router = await UniswapV2Router02.deploy(factory.target, weth.target);
  await router.waitForDeployment();
  console.log("UniswapV2Router02 deployed to:", router.target);

  // Set feeTo to a TEST placeholder or a Testnet multisig address
  // IMPORTANT: This should be a clearly labeled TEST placeholder or a Testnet multisig
  const testMultisigPlaceholder = "0xTEST_MULTISIG_PLACEHOLDER"; // Replace with an actual Testnet multisig address if available
  await factory.setFeeTo(testMultisigPlaceholder);
  console.log("Factory feeTo set to:", testMultisigPlaceholder);

  // Example: Create a pair and add liquidity (for testing purposes)
  // This part can be moved to a separate script or test file
  // await lavaToken.approve(router.target, ethers.parseEther("1000"));
  // await weth.approve(router.target, ethers.parseEther("10"));
  // await router.addLiquidityETH(
  //   lavaToken.target,
  //   ethers.parseEther("1000"),
  //   ethers.parseEther("900"),
  //   ethers.parseEther("9"),
  //   deployer.address,
  //   Math.floor(Date.now() / 1000) + 60 * 10
  // );
  // console.log("Added initial liquidity for LAVA/WETH");

  console.log("Deployment complete!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

