import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import useRecommendations from "../../../hooks/useRecommendations";
import SectionHeader from "../shared/SectionHeader";

function RecommendationCard() {
  const {
    recommendations,
    loading,
  } = useRecommendations();

  const navigate = useNavigate();

  const recommendationCount = recommendations.length;

  const highPriorityCount = recommendations.filter(
    (recommendation) => recommendation.priority === "HIGH"
  ).length;

  // Show only the top 5 recommendations on the dashboard
  const topRecommendations = recommendations.slice(0, 5);

  return (
    <motion.div
      whileHover={{
        y: -6,
        boxShadow: "0 20px 45px rgba(99,102,241,0.12)",
      }}
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 20,
      }}
      className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
    >
      <SectionHeader
  title="AI Recommendations"
  action={`${recommendationCount} Active`}
/>

      <div className="mt-6 rounded-3xl bg-gradient-to-br from-violet-50 to-indigo-50 p-6 text-center">
        <Sparkles
          className="mx-auto mb-5 text-violet-500"
          size={34}
        />

        <p className="text-slate-600">
          ArcPilot recommends paying
        </p>

        <h2 className="mt-2 text-5xl font-bold text-indigo-600">
          {loading ? "..." : recommendationCount}
        </h2>

        <p className="mt-2 text-slate-600">
          bills now
        </p>

        <p className="mt-6 text-sm text-slate-500">
          High Priority
        </p>

        <h3 className="text-2xl font-semibold text-red-600">
          {loading ? "..." : highPriorityCount}
        </h3>

        <div className="mt-8 space-y-3">
          {loading ? (
            <p className="text-sm text-slate-500">
              Loading recommendations...
            </p>
          ) : recommendationCount === 0 ? (
            <p className="text-sm text-slate-500">
              No recommendations available.
            </p>
          ) : (
            topRecommendations.map((recommendation) => (
              <div
                key={recommendation.id}
                className="rounded-xl border border-slate-200 bg-white p-3 text-left"
              >
                <p className="font-semibold text-slate-900">
                  {recommendation.bill}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {recommendation.reason}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-100 px-2 py-1 text-xs font-medium text-indigo-700">
                    {recommendation.action}
                  </span>

                  <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                    {recommendation.priority}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Confidence: {recommendation.confidence ?? 0}%
                </p>
              </div>
            ))
          )}
        </div>

        <button
  onClick={() => navigate("/app/recommendations")}
  className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 font-medium text-white transition hover:bg-indigo-700"
>
  Review All ({recommendationCount})
  <ArrowRight size={18} />
</button>
      </div>
    </motion.div>
  );
}

export default RecommendationCard;