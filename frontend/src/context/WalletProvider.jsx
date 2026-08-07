import { useEffect, useState } from "react";
import { WalletContext } from "./WalletContext";

export function WalletProvider({ children }) {
  const [walletAddress, setWalletAddress] = useState(null);
  const [connected, setConnected] = useState(false);

  // Restore wallet after page refresh
  useEffect(() => {
    const savedWallet = localStorage.getItem("walletAddress");

    if (savedWallet) {
      setWalletAddress(savedWallet);
      setConnected(true);
    }
  }, []);

  const connectWallet = (address) => {
    localStorage.setItem("walletAddress", address);
    localStorage.setItem("walletConnected", "true");

    setWalletAddress(address);
    setConnected(true);

    // Notify dashboard to refresh
    window.dispatchEvent(new Event("wallet-connected"));
  };

  const disconnectWallet = () => {
  setWalletAddress(null);
  setConnected(false);

  localStorage.removeItem("walletAddress");
  localStorage.removeItem("walletConnected");

  // Notify the application
  window.dispatchEvent(new Event("wallet-disconnected"));
};

  return (
    <WalletContext.Provider
      value={{
        walletAddress,
        connected,
        connectWallet,
        disconnectWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}