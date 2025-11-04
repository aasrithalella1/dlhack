const { Wallet } = require("ethers");
const fs = require("fs");

// create new random wallet
const w = Wallet.createRandom();

// print the key & address so you can copy if needed
console.log("PRIVATE_KEY="+w.privateKey);
console.log("ADDRESS="+w.address);

// write .env (overwrites if exists)
fs.writeFileSync(".env",
`RPC_URL=https://rpc.blockchain.didlab.org
PRIVATE_KEY=${w.privateKey}
ADDR=${w.address}
`, { encoding: "utf8" });

console.log(".env written with RPC_URL, PRIVATE_KEY, ADDR");
