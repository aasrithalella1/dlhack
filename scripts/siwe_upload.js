const fs = require("fs");
const path = require("path");
const { Wallet } = require("ethers");

const API = "https://api.didlab.org";
const IMG_PATH = process.argv[2] || "assets/badge.png";

async function main() {
  // derive address from PRIVATE_KEY
  const pk = process.env.PRIVATE_KEY;
  if (!pk || !pk.startsWith("0x")) throw new Error("Set PRIVATE_KEY in .env first");
  const wallet = new Wallet(pk);
  const address = await wallet.getAddress();

  // 1) SIWE prepare
  const prep = await fetch(`${API}/v1/siwe/prepare`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ address })
  }).then(r=>r.json());
  if (!prep.message) throw new Error("SIWE prepare failed");

  // 2) Sign message
  const signature = await wallet.signMessage(prep.message);

  // 3) Verify -> JWT
  const ver = await fetch(`${API}/v1/siwe/verify`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ address, signature })
  }).then(r=>r.json());
  const jwt = ver.token;
  if (!jwt) throw new Error("SIWE verify failed");

  // 4) Upload image
  if (!fs.existsSync(IMG_PATH)) {
    throw new Error(`Put any small PNG at ${IMG_PATH} before running this step.`);
  }
  const form1 = new FormData();
  form1.append("file", fs.createReadStream(path.resolve(IMG_PATH)));
  const up1 = await fetch(`${API}/v1/ipfs/upload`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${jwt}` },
    body: form1
  }).then(r=>r.json());
  const cidImg = up1.cid;
  if (!cidImg) throw new Error("Image upload failed");

  // 5) Create + upload metadata
  const meta = {
    name: "DIDLab Hackathon Badge (Solo)",
    description: "70-minute solo proof-of-build",
    image: `ipfs://${cidImg}`,
    attributes: [
      { trait_type: "wallet", value: address },
      { trait_type: "repo", value: "add-after-push" }
    ]
  };
  fs.writeFileSync("metadata.json", JSON.stringify(meta, null, 2));

  const form2 = new FormData();
  form2.append("file", fs.createReadStream(path.resolve("metadata.json")));
  const up2 = await fetch(`${API}/v1/ipfs/upload`, {
    method: "POST",
    headers: { "Authorization": `Bearer ${jwt}` },
    body: form2
  }).then(r=>r.json());

  const tokenUri = `ipfs://${up2.cid}`;
  console.log("TOKEN_URI:", tokenUri);
  try { fs.appendFileSync(".env", `\nTOKEN_URI=${tokenUri}\n`); } catch {}
}

main().catch(e=>{ console.error(e); process.exit(1); });
