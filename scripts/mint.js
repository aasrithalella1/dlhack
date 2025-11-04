const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const { BADGE_ADDRESS, TOKEN_URI } = process.env;
  if (!BADGE_ADDRESS) throw new Error("Set BADGE_ADDRESS in .env (deploy step should have written it).");
  if (!TOKEN_URI) throw new Error("Set TOKEN_URI in .env (run siwe_upload step first).");

  const [me] = await hre.ethers.getSigners();
  const C = await hre.ethers.getContractAt("DidLabBadge", BADGE_ADDRESS);
  const tx = await C.mintTo(me.address, TOKEN_URI);
  const rc = await tx.wait();
  const id = (await C.nextId()) - 1n;

  console.log("mint tx:", rc.hash);
  console.log("tokenId:", id.toString());
  console.log("tokenURI:", await C.tokenURI(id));
}

main().catch(e=>{ console.error(e); process.exit(1); });
