import { connectWallet as connectWalletApi } from "../api/walletApi";

export async function connectMetaMask() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed.");
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  const walletAddress = accounts[0];

  // Save connected wallet to backend
  await connectWalletApi(walletAddress);

  return walletAddress;
}