import express from "express";
import dotenv from "dotenv";
import {
  initializeAppKit,
  getAppKit,
  getAdapter,
  getUsdcBalance,
} from "./appKitClient.js";

import { ArcTestnet } from "@circle-fin/app-kit/chains";

dotenv.config();

await initializeAppKit();

const kit = getAppKit();

console.log("========== AppKit Methods ==========");
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(kit)));
console.log("====================================");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "ArcPilot AppKit Service",
    sdk: {
      initialized: !!kit,
      type: kit.constructor.name,
    },
    environment: {
      port: process.env.PORT,
      privateKeyConfigured: !!process.env.PRIVATE_KEY,
      kitKeyConfigured: !!process.env.KIT_KEY,
    },
  });
});

app.get("/balance", async (req, res) => {
  try {
    const balance = await getUsdcBalance();

    res.json(balance);
  } catch (error) {
    console.error("========== BALANCE ERROR ==========");
    console.error(error);
    console.error("===================================");

    res.status(500).json({
      error: error.message,
    });
  }
});

app.post("/estimate-send", async (req, res) => {
  console.log("POST /estimate-send called");

  try {
    const { to, amount } = req.body;

    console.log("========== ESTIMATE REQUEST ==========");
    console.log(req.body);
    console.log("Recipient:", to);
    console.log("Amount:", amount);
    console.log("Amount Type:", typeof amount);
    console.log("Chain:", ArcTestnet);
    console.log("======================================");

    const estimate = await getAppKit().estimateSend({
      from: {
        adapter: getAdapter(),
        chain: ArcTestnet,
      },
      to,
      amount,
      token: "USDC",
    });

    res.json(estimate);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

app.post("/send", async (req, res) => {
  console.log("POST /send called");

  try {
    const { to, amount } = req.body;

    console.log("========== SEND REQUEST ==========");
    console.log(req.body);
    console.log("Recipient:", to);
    console.log("Amount:", amount);
    console.log("Amount Type:", typeof amount);
    console.log("Chain:", ArcTestnet);
    console.log("==================================");

    const result = await getAppKit().send({
      from: {
        adapter: getAdapter(),
        chain: ArcTestnet,
      },
      to,
      amount,
      token: "USDC",
    });

    // Override outdated SDK explorer URL
if (result?.txHash) {
  result.explorerUrl = `https://testnet.arcscan.app/tx/${result.txHash}`;
}

    console.log("========== SEND RESPONSE ==========");
console.dir(result, { depth: null });
console.log("===================================");

    res.json(result);
  } catch (error) {
    console.error("========== SEND ERROR ==========");
    console.error(error);
    console.error("================================");

    res.status(500).json({
      error: error.message,
    });
  }
});

console.log("POST /estimate-send route registered");

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AppKit Service running on port ${PORT}`);
});