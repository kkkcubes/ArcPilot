import { AppKit } from "@circle-fin/app-kit";
import { createViemAdapterFromPrivateKey } from "@circle-fin/adapter-viem-v2";
import { ArcTestnet } from "@circle-fin/app-kit/chains";

let adapter;
let kit;

let cachedBalance = null;
let cachedBalanceTimestamp = 0;

const BALANCE_CACHE_TTL = 10_000;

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
  console.log(
    Object.getOwnPropertyNames(
      Object.getPrototypeOf(adapter)
    )
  );
  console.log("====================================");

  // Print the wallet address that AppKit is using
  const address = await adapter.getAddress(ArcTestnet);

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
  const now = Date.now();

  if (
    cachedBalance !== null &&
    now - cachedBalanceTimestamp < BALANCE_CACHE_TTL
  ) {
    console.log("Returning cached USDC balance");
    return cachedBalance;
  }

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

  const result = {
    address,
    balance: Number(balance) / 1e6,
    symbol: "USDC",
  };

  cachedBalance = result;
  cachedBalanceTimestamp = now;

  console.log("Fetched fresh USDC balance:", result.balance);

  return result;
}