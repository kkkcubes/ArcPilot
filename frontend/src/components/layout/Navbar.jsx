import { useEffect, useRef, useState } from "react";
import { Bell, Menu, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

import { useWallet } from "../../hooks/useWallet";
import { connectMetaMask } from "../../services/walletService";
import { saveWalletAddress } from "../../services/walletApi";

import WalletDropdown from "./WalletDropdown";

function Navbar() {
  const {
    connected,
    walletAddress,
    connectWallet,
  } = useWallet();

  const [showWalletMenu, setShowWalletMenu] = useState(false);

  const walletMenuRef = useRef(null);

  const handleConnectWallet = async () => {
    try {
      // Step 1: Ask MetaMask for permission
      const address = await connectMetaMask();

      // Step 2: Save wallet in backend
      await saveWalletAddress(address);

      // Step 3: Update React Context
connectWallet(address);

// Step 4: Refresh dashboard
window.dispatchEvent(
  new Event("wallet-connected")
);

toast.success("Wallet connected successfully.");
    } catch (error) {
      console.error(error);

      toast.error(error.message || "Failed to connect wallet.");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        walletMenuRef.current &&
        !walletMenuRef.current.contains(event.target)
      ) {
        setShowWalletMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

      <div className="flex items-center gap-5">

        <button className="rounded-lg p-2 transition hover:bg-slate-100">
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard
          </h1>

          <p className="text-sm text-slate-500">
            Overview of your treasury
          </p>
        </div>

      </div>

      <div className="flex items-center gap-6">

        <button className="relative rounded-lg p-2 transition hover:bg-slate-100">
          <Bell size={20} />
        </button>

        {!connected ? (
          <button
            onClick={handleConnectWallet}
            className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700"
          >
            Connect Wallet
          </button>
        ) : (
          <div
            ref={walletMenuRef}
            className="relative"
          >
            <button
              onClick={() =>
                setShowWalletMenu(!showWalletMenu)
              }
              className="flex items-center gap-2 rounded-lg bg-emerald-100 px-4 py-2 font-medium text-emerald-700 transition hover:bg-emerald-200"
            >
              <span>
                {walletAddress.slice(0, 6)}...
                {walletAddress.slice(-4)}
              </span>

              <ChevronDown
                size={18}
                className={`transition-transform ${
                  showWalletMenu
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {showWalletMenu && (
              <WalletDropdown
                onClose={() =>
                  setShowWalletMenu(false)
                }
              />
            )}
          </div>
        )}

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
            A
          </div>

          <div>
            <p className="font-medium text-slate-800">
              ArcPilot User
            </p>

            <p className="text-sm text-slate-500">
              Connected
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;