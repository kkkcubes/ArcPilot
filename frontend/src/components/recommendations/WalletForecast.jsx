import { motion } from "framer-motion";

function WalletForecast({
  forecast,
  loading,
}) {
  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        Loading wallet forecast...
      </div>
    );
  }

  if (
    !forecast ||
    !forecast.timeline ||
    forecast.timeline.length === 0
  ) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        No wallet forecast available.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        ease: "easeOut",
      }}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <h2 className="mb-6 text-xl font-bold">
        💰 Wallet Forecast
      </h2>

      <div className="space-y-6">
        {forecast.timeline.map((item, index) => (
          <div key={index}>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
              <div>
                <p className="font-semibold">
                  {item.title}
                </p>

                <p className="text-sm text-slate-500">
                  {item.type}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xl font-bold text-indigo-600">
                  {item.balance.toFixed(2)} USDC
                </p>
              </div>
            </div>

            {index < forecast.timeline.length - 1 && (
              <div className="flex justify-center py-2">
                <div className="text-2xl">
                  ↓
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default WalletForecast;