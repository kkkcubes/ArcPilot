import { Copy, ExternalLink, LogOut, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { useWallet } from "../../hooks/useWallet";

function WalletDropdown({ onClose }) {
  const {
    walletAddress,
    disconnectWallet,
  } = useWallet();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(walletAddress);
      toast.success("Wallet address copied");
    } catch {
      toast.error("Failed to copy address");
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    toast.success("Wallet disconnected");

    if (onClose) {
      onClose();
    }
  };

  const handleViewOnExplorer = () => {
    // Replace with the official Arc Explorer URL you're using.
    const explorerUrl =
  `https://testnet.arcscan.app/address/${walletAddress}`;

    window.open(explorerUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">

      <div className="flex items-center gap-2">
        <CheckCircle2
          size={18}
          className="text-green-600"
        />

        <span className="font-semibold text-slate-800">
          Connected
        </span>
      </div>

      <div className="mt-3 rounded-xl bg-slate-100 p-3">
        <p className="break-all text-sm text-slate-700">
          {walletAddress}
        </p>
      </div>

      <div className="mt-4 space-y-2">

        <button
          onClick={handleCopy}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100"
        >
          <Copy size={18} />
          Copy Address
        </button>

        <button
          onClick={handleViewOnExplorer}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100"
        >
          <ExternalLink size={18} />
          View on Arc Explorer
        </button>

        <button
          onClick={handleDisconnect}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={18} />
          Disconnect Wallet
        </button>

      </div>

    </div>
  );
}

export default WalletDropdown;