import api from "../api/axios";

export async function sendPayment({
  userId,
  billTitle,
  amount,
  recipientWallet,
}) {
  const response = await api.post("/payments/send", {
    userId,
    billTitle,
    amount,
    recipientWallet,
  });

  return response.data;
}