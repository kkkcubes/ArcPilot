import { useState } from "react";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Trash2,
  Check,
  Sparkles,
} from "lucide-react";
import useRecommendationExplanation from "../../hooks/useRecommendationExplanation";
import { motion, AnimatePresence } from "framer-motion";

function RecommendationCard({
  recommendation,
  onApprove,
  onDelete,
}) {

  const [showExplanation, setShowExplanation] = useState(false);

  const {
    explanation,
    loading,
    loadExplanation,
  } = useRecommendationExplanation();

  const getBadgeColor = (action) => {
    switch (action) {
      case "PAY":
        return "bg-green-100 text-green-700";

      case "DELAY":
        return "bg-yellow-100 text-yellow-700";

      case "SCHEDULE":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "HIGH":
        return "bg-red-100 text-red-700";

      case "MEDIUM":
        return "bg-yellow-100 text-yellow-700";

      case "LOW":
        return "bg-green-100 text-green-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getConfidenceBadge = (confidence) => {
  if (confidence >= 90) {
    return {
      label: "HIGH",
      className: "bg-green-100 text-green-700",
    };
  }

  if (confidence >= 70) {
    return {
      label: "MEDIUM",
      className: "bg-yellow-100 text-yellow-700",
    };
  }

  return {
    label: "LOW",
    className: "bg-red-100 text-red-700",
  };
};

  const getIcon = (action) => {
    switch (action) {
      case "PAY":
        return <CheckCircle size={18} />;

      case "DELAY":
        return <Clock size={18} />;

      case "SCHEDULE":
        return <AlertCircle size={18} />;

      default:
        return <AlertCircle size={18} />;
    }
  };

  const handleToggleExplanation = async () => {

    if (!showExplanation && !explanation) {
      await loadExplanation(recommendation.id);
    }

    setShowExplanation(!showExplanation);
  };

  return (
  <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.35,
    ease: "easeOut",
  }}
    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
  >
    <div className="flex items-start justify-between">
  <div>
    <h3 className="text-xl font-bold text-slate-900">
      {recommendation.bill}
    </h3>

    <p className="mt-1 text-sm text-slate-500">
      AI Payment Recommendation
    </p>
  </div>

  <span
    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${getBadgeColor(
      recommendation.action
    )}`}
  >
    {getIcon(recommendation.action)}
    {recommendation.action}
  </span>
</div>

<p className="mt-3 text-sm text-slate-600">
  {recommendation.action === "PAY" &&
    "Pay immediately to avoid delays."}

  {recommendation.action === "DELAY" &&
    "Delay this payment to preserve cash flow."}

  {recommendation.action === "SCHEDULE" &&
    "Schedule this payment for a better time."}
</p>

      <div className="mt-4 space-y-4">

        <div className="flex items-center justify-between">

          <span className="text-sm font-medium text-slate-500">
            Priority
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityBadge(
              recommendation.priority
            )}`}
          >
            {recommendation.priority ?? "N/A"}
          </span>

        </div>

        <div className="space-y-2">

          <div className="flex items-center justify-between">

  <span className="text-sm font-medium text-slate-500">
    AI Confidence
  </span>

  <div className="flex items-center gap-2">

    <span className="text-sm font-semibold">
      {recommendation.confidence ?? 0}%
    </span>

    <span
      className={`rounded-full px-2 py-1 text-xs font-semibold ${
        getConfidenceBadge(recommendation.confidence ?? 0).className
      }`}
    >
      {getConfidenceBadge(recommendation.confidence ?? 0).label}
    </span>

  </div>

</div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">

            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-700"
              style={{
                width: `${recommendation.confidence ?? 0}%`,
              }}
            />

          </div>

        </div>

        <div className="rounded-xl bg-emerald-50 p-4">

          <p className="text-xs uppercase tracking-wide text-emerald-700">
            Cash Remaining
          </p>

          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {recommendation.cashRemaining != null
              ? `${recommendation.cashRemaining.toFixed(2)} USDC`
              : "N/A"}
          </p>

        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">

          <p className="text-xs uppercase tracking-wide text-amber-700">
            ⚠️ Risk
          </p>

          <p className="mt-2 text-sm text-amber-800">
            {recommendation.risk ?? "No significant risk"}
          </p>

        </div>

        <div>

          <p className="text-xs uppercase tracking-wide text-slate-500">
            AI Reasoning
          </p>

          <p className="mt-2 text-slate-600">
            {recommendation.reason}
          </p>

        </div>

      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">

  <button
    onClick={handleToggleExplanation}
    className="flex items-center gap-2 rounded-xl border border-indigo-300 px-5 py-2 font-medium text-indigo-700 transition hover:bg-indigo-50"
  >
    <Sparkles size={16} />
Explain

    {showExplanation ? (
      <ChevronUp size={18} />
    ) : (
      <ChevronDown size={18} />
    )}
  </button>

  <button
    onClick={() => onDelete(recommendation.id)}
    className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2 font-medium text-white transition hover:bg-red-700"
  >
    <>
  <Trash2 size={16} />
  Delete
</>
  </button>

  <button
    onClick={() => onApprove(recommendation.id)}
    disabled={recommendation.status === "APPROVED"}
    className={`flex items-center gap-2 rounded-xl px-5 py-2 font-medium transition ${
  recommendation.status === "APPROVED"
    ? "cursor-not-allowed bg-slate-300 text-white"
    : "bg-indigo-600 text-white hover:bg-indigo-700"
}`}
  >
    <Check size={16} />
    {recommendation.status === "APPROVED"
      ? "Approved"
      : "Approve"}
  </button>

</div>

<AnimatePresence>
  {showExplanation && (
    <motion.div
      initial={{
        opacity: 0,
        height: 0,
      }}
      animate={{
        opacity: 1,
        height: "auto",
      }}
      exit={{
        opacity: 0,
        height: 0,
      }}
      transition={{
        duration: 0.25,
      }}
      className="mt-6 overflow-hidden rounded-xl border border-indigo-200 bg-indigo-50 p-4"
    >
      <h4 className="mb-3 font-semibold text-indigo-700">
        🤖 AI Explanation
      </h4>

      {loading ? (
        <p className="text-sm text-slate-600">
          Loading explanation...
        </p>
      ) : (
        <ul className="space-y-2">
          {explanation?.reasons?.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <span>✓</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )}
</AnimatePresence>

  </motion.div>
);

}


export default RecommendationCard;