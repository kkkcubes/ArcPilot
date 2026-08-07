import { motion } from "framer-motion";
import toast from "react-hot-toast";

function PaymentSuccessModal({
  open,
  payment,
  onClose,
}) {
  if (!open) return null;

  const shortenHash = (value, start = 8, end = 6) => {
    if (!value) return "-";
    return `${value.slice(0, start)}...${value.slice(-end)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
        className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl"
      >
        {/* Success Header */}

        <div className="text-center">
          <motion.div
            initial={{
              scale: 0,
              rotate: -180,
            }}
            animate={{
              scale: 1,
              rotate: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
            }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-6xl shadow-lg"
          >
            ✅
          </motion.div>

          <h2 className="mt-5 text-3xl font-bold">
            Payment Successful
          </h2>

          <p className="mt-2 text-slate-500">
            Your blockchain transaction has been confirmed.
          </p>

          <div className="mt-5 inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            🟢 Confirmed on Arc Testnet
          </div>
        </div>

        {/* Payment Details */}

        <div className="mt-8 space-y-4">

          {/* Bill */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Bill
            </span>

            <span className="font-semibold">
              {payment?.billTitle ?? "-"}
            </span>
          </div>

          {/* Amount */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Amount
            </span>

            <span className="font-semibold">
  {Number(payment?.amount ?? 0).toFixed(2)}{" "}
  {payment?.asset ?? "USDC"}
</span>
          </div>

          {/* Network */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Network
            </span>

            <span className="font-semibold">
              Arc Testnet
            </span>
          </div>

          {/* Recipient */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Recipient
            </span>

            <span className="font-mono">
              {shortenHash(payment?.recipientWallet, 6, 4)}
            </span>
          </div>

          {/* Transaction */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Transaction
            </span>

            <div className="flex items-center gap-2">
              <span className="font-mono">
                {shortenHash(payment?.txHash, 10, 8)}
              </span>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(payment?.txHash || "");
                  toast.success("Transaction hash copied");
                }}
                className="text-sm transition hover:text-indigo-700"
              >
                📋
              </button>
            </div>
          </div>

          {/* Status */}

          <div className="flex justify-between border-b pb-2">
            <span className="text-slate-500">
              Status
            </span>

            <span className="font-semibold text-green-600">
              {payment?.state ?? "SUCCESS"}
            </span>
          </div>
        </div>

        {/* Buttons */}

        <div className="mt-8 flex flex-col gap-3">
          {payment?.explorerUrl && (
            <a
              href={payment.explorerUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white transition hover:scale-[1.02] hover:bg-indigo-700"
            >
              🔗 View on ArcScan
            </a>
          )}

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-3 font-semibold transition hover:bg-slate-100"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default PaymentSuccessModal;