import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";
import "hardhat-deploy";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
    const { deployments, getNamedAccounts } = hre;
    const { deploy } = deployments;

    const { deployer } = await getNamedAccounts();

    console.log("Deploying SubscriptionManager with account:", deployer);

    await deploy("SubscriptionManager", {
        from: deployer,
        args: [],
        log: true,
        waitConfirmations: 1,
    });
};

export default func;
func.tags = ["SubscriptionManager"];