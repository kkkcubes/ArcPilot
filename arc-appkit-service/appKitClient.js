import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromPrivateKey } from "@circle-fin/adapter-viem-v2";
import { ArcTestnet } from "@circle-fin/app-kit/chains";

let adapter;
let kit;

export async function initializeAppKit() {
  adapter = createViemAdapterFromPrivateKey({
    privateKey: process.env.PRIVATE_KEY,
    capabilities: {
      addressContext: "user-controlled",
      supportedChains: [ArcTestnet],
    },
  });

  console.log("========== Adapter ==========");
  console.log(adapter);
  console.log("=============================");

  console.log("========== Adapter Methods ==========");
  console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(adapter)));
  console.log("====================================");

  // Print the wallet address that AppKit is using
  const address = await adapter.getAddress(ArcTestnet);

  // Read the USDC balance directly from the blockchain
  const publicClient = await adapter.getPublicClient(ArcTestnet);

  const balance = await publicClient.readContract({
    address: ArcTestnet.usdcAddress,
    abi: [
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [
          {
            name: "account",
            type: "address",
          },
        ],
        outputs: [
          {
            type: "uint256",
          },
        ],
      },
    ],
    functionName: "balanceOf",
    args: [address],
  });

  console.log("========== RAW USDC BALANCE ==========");
  console.log(balance.toString());
  console.log("======================================");

  console.log("USDC Contract:", ArcTestnet.usdcAddress);

  console.log("================================");
  console.log("Adapter Wallet:", address);
  console.log("================================");

  // Print the chain configuration being used
  console.log("========== CHAIN ==========");
  console.log(ArcTestnet);
  console.log("===========================");

  kit = new AppKit({
    adapter,
    apiKey: process.env.KIT_KEY,
  });

  return kit;
}

export function getAppKit() {
  return kit;
}

export function getAdapter() {
  return adapter;
}

export async function getUsdcBalance() {
  const address = await adapter.getAddress(ArcTestnet);

  const publicClient = await adapter.getPublicClient(ArcTestnet);

  const balance = await publicClient.readContract({
    address: ArcTestnet.usdcAddress,
    abi: [
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [
          {
            name: "account",
            type: "address",
          },
        ],
        outputs: [
          {
            type: "uint256",
          },
        ],
      },
    ],
    functionName: "balanceOf",
    args: [address],
  });

  return {
    address,
    balance: Number(balance) / 1e6,
    symbol: "USDC",
  };
}