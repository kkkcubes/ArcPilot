import api from "./axios";

export async function connectWallet(walletAddress) {
  const response = await api.post("/wallet/connect", {
    walletAddress,
  });

  return response.data;
}

export async function getWalletBalance() {
  const response = await api.get("/wallet/balance");
  return response.data;
}