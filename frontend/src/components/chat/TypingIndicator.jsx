import { Bot } from "lucide-react";
import { motion } from "framer-motion";

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
        <Bot
          size={20}
          className="text-indigo-600"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          ArcPilot AI
        </p>

        <div className="flex items-center gap-2">
          <motion.div
            className="h-2 w-2 rounded-full bg-indigo-500"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: 0,
            }}
          />

          <motion.div
            className="h-2 w-2 rounded-full bg-indigo-500"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: 0.15,
            }}
          />

          <motion.div
            className="h-2 w-2 rounded-full bg-indigo-500"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: 0.3,
            }}
          />

          <span className="ml-2 text-sm text-slate-500">
            ArcPilot AI is thinking...
          </span>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;