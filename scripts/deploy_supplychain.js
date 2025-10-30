import "dotenv/config";
import { JsonRpcProvider, Wallet, ContractFactory } from "ethers";
// Use createRequire to load JSON artifact without import assertions (works on wider Node versions)
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const artifact = require("../artifacts/contracts/FoodSupplyChain.sol/FoodSupplyChain.json");

const RPC = process.env.RPC_URL || "http://100.114.157.9:8545";
const RAW_KEY = process.env.DEPLOYER_KEY || "";
const KEY = RAW_KEY && RAW_KEY.startsWith("0x") ? RAW_KEY : (RAW_KEY ? `0x${RAW_KEY}` : "");

async function main() {
  if (!KEY || KEY.length !== 66) {
    throw new Error("DEPLOYER_KEY missing/invalid. Set a Hardhat node private key in .env (DEPLOYER_KEY=0x...).");
  }

  const provider = new JsonRpcProvider(RPC);
  const signer = new Wallet(KEY, provider);
  console.log("Deployer:", signer.address);

  // Ensure artifact is present (run `npx hardhat compile` if not)
  const { abi, bytecode } = artifact;
  if (!abi || !bytecode) throw new Error("Artifact not found. Compile the contracts first.");

  const factory = new ContractFactory(abi, bytecode, signer);
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const addr = await contract.getAddress();
  console.log("FoodSupplyChain deployed at:", addr);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
