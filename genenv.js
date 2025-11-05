const { Wallet } = require("ethers");
const fs = require("fs");

// make a fresh burner
const w = Wallet.createRandom();

// write a clean .env (NO spaces, full 0x + 64 hex chars)
const env = `RPC_URL=https://eth.didlab.org
PRIVATE_KEY=${w.privateKey}
`;
fs.writeFileSync(".env", env, "utf8");

// show you the values so you can fund the wallet later
console.log("PRIVATE_KEY:", w.privateKey);
console.log("ADDRESS:",     w.address);
