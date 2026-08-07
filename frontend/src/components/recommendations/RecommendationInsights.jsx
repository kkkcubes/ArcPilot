import { motion } from "framer-motion";

function RecommendationInsights({
  insights,
  loading,
}) {

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          🤖 AI Treasury Insights
        </h2>

        <p className="mt-4 text-slate-500">
          Generating AI insights...
        </p>
      </div>
    );
  }

  if (!insights || insights.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          🤖 AI Treasury Insights
        </h2>

        <p className="mt-4 text-slate-500">
          No insights available.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-indigo-900">
        🤖 AI Treasury Insights
      </h2>

      <p className="mt-2 text-sm text-indigo-700">
        AI-generated summary of your current treasury status.
      </p>

      <ul className="mt-6 space-y-3">
        {insights.map((insight, index) => (
          <li
            key={index}
            className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
          >
            <span className="mt-1 text-indigo-600">
              •
            </span>

            <span className="text-slate-700">
              {insight}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default RecommendationInsights;