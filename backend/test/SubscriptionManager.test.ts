import { expect } from "chai";
import { ethers, deployments } from "hardhat";
import { SubscriptionManager, ERC20Mock } from "../typechain-types";

describe("SubscriptionManager", function () {
    let subscriptionManager: SubscriptionManager;
    let token: ERC20Mock;
    let subscriber: any;
    let merchant: any;

    beforeEach(async function () {
        const accounts = await ethers.getSigners();
        subscriber = accounts[1];
        merchant = accounts[2];

        // Primero el fixture
        await deployments.fixture(["SubscriptionManager"]);
        const contract = await deployments.get("SubscriptionManager");

        subscriptionManager = await ethers.getContractAt(
            "SubscriptionManager",
            contract.address
        );

        // Luego el mock ERC20 (después del fixture para que no se borre)
        const ERC20MockFactory = await ethers.getContractFactory("ERC20Mock");
        token = await ERC20MockFactory.deploy(
            "Mock USDC",
            "mUSDC",
            subscriber.address,
            ethers.parseEther("1000")
        );

        await token.waitForDeployment();
    });

    it("Should create subscription", async function () {
        await token.connect(subscriber).approve(
            await subscriptionManager.getAddress(),
            ethers.parseEther("100")
        );

        await subscriptionManager.connect(subscriber).createSubscription(
            merchant.address,
            await token.getAddress(),
            ethers.parseEther("10"),
            60
        );

        const sub = await subscriptionManager.getSubscription(1);
        expect(sub.active).to.equal(true);
        expect(sub.amount).to.equal(ethers.parseEther("10"));
    });

    it("Should execute payment", async function () {
        await token.connect(subscriber).approve(
            await subscriptionManager.getAddress(),
            ethers.parseEther("100")
        );

        await subscriptionManager.connect(subscriber).createSubscription(
            merchant.address,
            await token.getAddress(),
            ethers.parseEther("10"),
            1
        );

        await ethers.provider.send("evm_increaseTime", [2]);
        await ethers.provider.send("evm_mine", []);

        await subscriptionManager.connect(subscriber).executePayment(1);

        const merchantBalance = await token.balanceOf(merchant.address);
        expect(merchantBalance).to.equal(ethers.parseEther("10"));
    });

    it("Should cancel subscription", async function () {
        await token.connect(subscriber).approve(
            await subscriptionManager.getAddress(),
            ethers.parseEther("100")
        );

        await subscriptionManager.connect(subscriber).createSubscription(
            merchant.address,
            await token.getAddress(),
            ethers.parseEther("10"),
            60
        );

        await subscriptionManager.connect(subscriber).cancelSubscription(1);

        const sub = await subscriptionManager.getSubscription(1);
        expect(sub.active).to.equal(false);
    });
});