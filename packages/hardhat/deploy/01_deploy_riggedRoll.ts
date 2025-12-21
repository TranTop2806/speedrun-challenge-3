import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { ethers } from "hardhat/";
import { DiceGame, RiggedRoll } from "../typechain-types";

const deployRiggedRoll: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const diceGame = await hre.ethers.getContract("DiceGame", deployer);

  await deploy("RiggedRoll", {
    from: deployer,
    args: [await diceGame.getAddress()],
    log: true,
    autoMine: true,
  });

  const riggedRoll = await hre.ethers.getContract("RiggedRoll", deployer);

  const frontendAddress = "0x8A5d6a69D94a13354A923f6C64e6B08081059fb6"; 
  
  // if (frontendAddress && frontendAddress.startsWith("0x")) {
  //   console.log("\n Transferring ownership to frontend address...\n");
  //   await riggedRoll.transferOwnership(frontendAddress);
  // }
};

export default deployRiggedRoll;
deployRiggedRoll.tags = ["RiggedRoll"];

export default deployRiggedRoll;

deployRiggedRoll.tags = ["RiggedRoll"];
