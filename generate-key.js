const { Wallet } = require("ethers");
const fs = require("fs");
const w = Wallet.createRandom();
console.log("PRIVATE_KEY=" + w.privateKey);
console.log("ADDRESS=" + w.address);
fs.writeFileSync("generated_key.txt", `PRIVATE_KEY=${w.privateKey}\nADDRESS=${w.address}\n`);
