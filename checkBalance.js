const { ethers } = require("ethers");
require("dotenv").config();

(async () => {
  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  const balWei = await provider.getBalance(wallet.address);
  console.log("Address:", wallet.address);
  console.log("Balance:", ethers.formatEther(balWei), "TT");
})();
