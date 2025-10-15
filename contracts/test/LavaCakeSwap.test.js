const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("LavaCakeSwap Core Contracts", function () {
    let LavaToken, lavaToken;
    let WETH, weth;
    let UniswapV2Factory, factory;
    let UniswapV2Router02, router;
    let owner, addr1, addr2;

    const TEST_MULTISIG_PLACEHOLDER = "0x70997970C51812dc3A01088eE96237C59347A055"; // A sample address for testing

    beforeEach(async function () {
        [owner, addr1, addr2] = await ethers.getSigners();

        // Deploy LavaToken
        LavaToken = await ethers.getContractFactory("LavaToken");
        lavaToken = await LavaToken.deploy(ethers.parseEther("1000000"));
        await lavaToken.waitForDeployment();

        // Deploy WETH
        WETH = await ethers.getContractFactory("WETH");
        weth = await WETH.deploy();
        await weth.waitForDeployment();

        // Deploy Factory
        UniswapV2Factory = await ethers.getContractFactory("UniswapV2Factory");
        factory = await UniswapV2Factory.deploy(owner.address);
        await factory.waitForDeployment();

        // Deploy Router
        UniswapV2Router02 = await ethers.getContractFactory("UniswapV2Router02");
        router = await UniswapV2Router02.deploy(factory.target, weth.target);
        await router.waitForDeployment();
    });

    describe("LavaToken", function () {
        it("Should have the correct name and symbol", async function () {
            expect(await lavaToken.name()).to.equal("LavaCakeSwap Token");
            expect(await lavaToken.symbol()).to.equal("LAVA");
        });

        it("Should mint initial supply to the deployer", async function () {
            expect(await lavaToken.totalSupply()).to.equal(ethers.parseEther("1000000"));
            expect(await lavaToken.balanceOf(owner.address)).to.equal(ethers.parseEther("1000000"));
        });
    });

    describe("UniswapV2Factory", function () {
        it("Should have the correct feeToSetter", async function () {
            expect(await factory.feeToSetter()).to.equal(owner.address);
        });

        it("Should allow feeToSetter to set feeTo", async function () {
            await factory.setFeeTo(TEST_MULTISIG_PLACEHOLDER);
            expect(await factory.feeTo()).to.equal(TEST_MULTISIG_PLACEHOLDER);
        });

        it("Should create a pair", async function () {
            await factory.createPair(lavaToken.target, weth.target);
            const pairAddress = await factory.getPair(lavaToken.target, weth.target);
            expect(pairAddress).to.not.equal(ethers.ZeroAddress);
            expect(await factory.allPairsLength()).to.equal(1);
        });

        it("Should not allow creating duplicate pairs", async function () {
            await factory.createPair(lavaToken.target, weth.target);
            await expect(factory.createPair(lavaToken.target, weth.target)).to.be.revertedWith("UniswapV2: PAIR_EXISTS");
        });
    });

    describe("UniswapV2Router02", function () {
        it("Should have the correct factory and WETH addresses", async function () {
            expect(await router.factory()).to.equal(factory.target);
            expect(await router.WETH()).to.equal(weth.target);
        });

        it("Should add liquidity", async function () {
            await lavaToken.approve(router.target, ethers.parseEther("1000"));
            await weth.deposit({ value: ethers.parseEther("10") });
            await weth.approve(router.target, ethers.parseEther("10"));

            await expect(router.addLiquidityETH(
                lavaToken.target,
                ethers.parseEther("1000"),
                ethers.parseEther("900"),
                ethers.parseEther("9"),
                owner.address,
                Math.floor(Date.now() / 1000) + 60 * 10
            )).to.emit(factory, "PairCreated");

            const pairAddress = await factory.getPair(lavaToken.target, weth.target);
            const pair = await ethers.getContractAt("UniswapV2Pair", pairAddress);

            expect(await pair.balanceOf(owner.address)).to.be.gt(0);
        });

        it("Should swap tokens for tokens", async function () {
            // Add liquidity first
            await lavaToken.transfer(addr1.address, ethers.parseEther("10000"));
            await lavaToken.connect(addr1).approve(router.target, ethers.parseEther("10000"));
            await weth.connect(addr1).deposit({ value: ethers.parseEther("100") });
            await weth.connect(addr1).approve(router.target, ethers.parseEther("100"));

            await router.connect(addr1).addLiquidityETH(
                lavaToken.target,
                ethers.parseEther("10000"),
                ethers.parseEther("9000"),
                ethers.parseEther("90"),
                addr1.address,
                Math.floor(Date.now() / 1000) + 60 * 10
            );

            // Perform a swap
            const initialLavaBalance = await lavaToken.balanceOf(owner.address);
            const initialWETHBalance = await weth.balanceOf(owner.address);

            await weth.deposit({ value: ethers.parseEther("1") });
            await weth.approve(router.target, ethers.parseEther("1"));

            await router.swapExactTokensForTokens(
                ethers.parseEther("1"), // amountIn
                ethers.parseEther("0.01"), // amountOutMin
                [weth.target, lavaToken.target],
                owner.address,
                Math.floor(Date.now() / 1000) + 60 * 10
            );

            const finalLavaBalance = await lavaToken.balanceOf(owner.address);
            const finalWETHBalance = await weth.balanceOf(owner.address);

            expect(finalLavaBalance).to.be.gt(initialLavaBalance);
            expect(finalWETHBalance).to.be.lt(initialWETHBalance);
        });
    });
});

