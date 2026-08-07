import { Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const suggestions = [
  {
    icon: "💰",
    text: "Which bills should I pay first?",
  },
  {
    icon: "📊",
    text: "Give me my treasury summary",
  },
  {
    icon: "⚠️",
    text: "Which bills are high priority?",
  },
  {
    icon: "💸",
    text: "How much USDC have I spent this month?",
  },
];

function EmptyChat({ onSuggestionClick }) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="max-w-3xl text-center">

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg"
        >
          <Bot
            size={46}
            className="text-white"
          />
        </motion.div>

        <h1 className="text-4xl font-bold text-slate-900">
          ArcPilot AI Treasury Assistant
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Ask intelligent questions about your treasury,
          blockchain payments, wallet balance, AI
          recommendations and upcoming bills.
        </p>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <div className="mb-6 flex items-center justify-center gap-2">
            <Sparkles
              size={18}
              className="text-indigo-600"
            />

            <span className="font-semibold text-slate-700">
              Suggested Questions
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {suggestions.map((item) => (
              <motion.button
                key={item.text}
                whileHover={{
                  scale: 1.03,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                onClick={() => onSuggestionClick(item.text)}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left transition hover:border-indigo-300 hover:bg-indigo-50"
              >
                <div className="text-2xl">
                  {item.icon}
                </div>

                <p className="mt-3 font-medium text-slate-800">
                  {item.text}
                </p>
              </motion.button>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default EmptyChat;