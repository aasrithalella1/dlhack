const hre = require("hardhat");
const fs = require("fs");
async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const Badge = await hre.ethers.getContractFactory("DidLabBadge");
  const badge = await Badge.deploy(deployer.address);
  await badge.waitForDeployment();
  const addr = await badge.getAddress();
  console.log("DidLabBadge deployed to:", addr);
  fs.appendFileSync(".env", `\nBADGE_ADDRESS=${addr}\n`);
}
main().catch(e=>{ console.error(e); process.exit(1); });
