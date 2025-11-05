const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const balance = await deployer.provider.getBalance(deployer.address);
  console.log("Balance:", hre.ethers.formatEther(balance), "TT");

  const Badge = await hre.ethers.getContractFactory("DidLabBadge");
  console.log("Deploying contract... please wait ~15 seconds");

  const badge = await Badge.deploy(deployer.address);
  await badge.waitForDeployment();

  const deployedAddress = await badge.getAddress();
  console.log("✅ DidLabBadge deployed successfully!");
  console.log("Contract Address:", deployedAddress);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Deployment failed:", err);
    process.exit(1);
  });
