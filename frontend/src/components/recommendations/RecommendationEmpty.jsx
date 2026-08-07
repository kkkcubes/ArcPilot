import { Bot, Sparkles } from "lucide-react";

function RecommendationEmpty() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center shadow-sm">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100">
        <Bot
          size={40}
          className="text-violet-600"
        />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-800">
        No AI Recommendations
      </h2>

      <p className="mx-auto mt-3 max-w-lg text-slate-500">
  ArcPilot AI has not generated any payment recommendations yet.
  Analyze your bills to receive intelligent payment suggestions,
  cash flow insights, priority rankings, and treasury forecasts
  based on your wallet balance and upcoming bills.
</p>

      <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet-100 px-5 py-3 text-sm font-medium text-violet-700">
  <Sparkles size={18} />
  Click "🤖 Analyze Bills" to get started
</div>

    </div>
  );
}

export default RecommendationEmpty;