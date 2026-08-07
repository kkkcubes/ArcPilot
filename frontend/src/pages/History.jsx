import toast from "react-hot-toast";
import { motion } from "framer-motion";
import useHistory from "../hooks/useHistory";

function History() {
  const {
    payments,
    loading,
  } = useHistory();

  const formatDate = (dateString) => {
  if (!dateString) return "-";

  const date = new Date(dateString);
  const now = new Date();

  const isToday =
    date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    date.toDateString() === yesterday.toDateString();

  const time = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  if (isToday) {
    return `Today • ${time}`;
  }

  if (isYesterday) {
    return `Yesterday • ${time}`;
  }

  return `${date.toLocaleDateString()} • ${time}`;
};

const getBillIcon = (title = "") => {
  const value = title.toLowerCase();

  if (value.includes("electric")) return "💡";
  if (value.includes("internet")) return "📶";
  if (value.includes("wifi")) return "📶";
  if (value.includes("netflix")) return "🎬";
  if (value.includes("spotify")) return "🎵";
  if (value.includes("rent")) return "🏠";
  if (value.includes("water")) return "🚰";
  if (value.includes("gas")) return "🔥";
  if (value.includes("phone")) return "📱";
  if (value.includes("mobile")) return "📱";
  if (value.includes("aws")) return "☁️";
  if (value.includes("cricket")) return "🏏";

  return "🧾";
};

  if (loading) {
  return (
  <motion.div
    initial={{
      opacity: 0,
      y: 15,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    transition={{
      duration: 0.3,
      ease: "easeOut",
    }}
    className="space-y-6"
  >

      <div>
        <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-4 w-80 animate-pulse rounded bg-slate-200" />
      </div>

      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="h-6 w-40 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-4 w-52 animate-pulse rounded bg-slate-200" />
            </div>

            <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200" />
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-5">
            <div>
              <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-6 w-24 animate-pulse rounded bg-slate-200" />
            </div>

            <div>
              <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-6 w-24 animate-pulse rounded bg-slate-200" />
            </div>
          </div>

          {/* Transaction */}
          <div className="mt-6">
            <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
            <div className="mt-3 h-5 w-full animate-pulse rounded bg-slate-200" />
          </div>

          {/* Button */}
          <div className="mt-6 h-10 w-40 animate-pulse rounded-lg bg-slate-200" />
        </div>
      ))}

    </motion.div>
  );
}

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Payment History
        </h1>

        <p className="text-slate-500">
          View all completed blockchain payments.
        </p>
      </div>

     {payments.length === 0 ? (
  <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center shadow-sm">

    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-4xl">
      📄
    </div>

    <h2 className="mt-6 text-2xl font-bold text-slate-800">
      No Payments Yet
    </h2>

    <p className="mx-auto mt-3 max-w-md text-slate-500">
      Once you complete your first blockchain payment,
      it will automatically appear here along with the
      transaction details and ArcScan link.
    </p>

  </div>
) : (
        <div className="space-y-5">

          {payments.map((payment) => (

            <div
              key={payment.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >

              <div className="flex items-start justify-between">

                <div>

                  <div className="flex items-center gap-3">
  <span className="text-2xl">
    {getBillIcon(payment.billTitle)}
  </span>

  <h2 className="text-lg font-semibold text-slate-900">
    {payment.billTitle}
  </h2>
</div>

                  <p className="mt-1 text-sm text-slate-500">
  {formatDate(payment.createdAt)}
</p>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    payment.status === "SUCCESS"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {payment.status === "SUCCESS"
  ? "✓ Confirmed"
  : payment.status}
                </span>

              </div>

              <div className="mt-6 grid grid-cols-2 gap-5">

                <div>

                  <p className="text-sm text-slate-500">
                    Amount
                  </p>

                  <p className="font-semibold">
                    {Number(payment.amount).toFixed(2)} {payment.asset}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-slate-500">
                    Network
                  </p>

                  <p className="font-semibold">
  {payment.network || "Arc Testnet"}
</p>

                </div>

              </div>

              <div className="mt-5">

                <p className="text-sm text-slate-500">
                  Transaction Hash
                </p>

                <div className="mt-1 flex items-center gap-3">

                  <a
  href={payment.explorerUrl}
  target="_blank"
  rel="noreferrer"
  className="font-mono break-all text-sm text-indigo-600 transition hover:underline"
>
  {payment.txHash
    ? `${payment.txHash.slice(0, 10)}...${payment.txHash.slice(-8)}`
    : "-"}
</a>

                  {payment.txHash && (
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(payment.txHash);
                        toast.success("Transaction hash copied.");
                      }}
                      className="text-sm text-indigo-600 hover:text-indigo-800"
                    >
                      📋 Copy
                    </button>
                  )}

                </div>

              </div>

              {payment.explorerUrl && (
                <a
                  href={payment.explorerUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
                >
                  🔗 View on ArcScan
                </a>
              )}

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default History;