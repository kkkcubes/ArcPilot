import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, User } from "lucide-react";
import { motion } from "framer-motion";

function ChatMessage({ message }) {
  const isUser = message.role === "user";

  const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`flex items-end gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100">
          <Bot
            size={20}
            className="text-indigo-600"
          />
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-4 shadow-sm ${
          isUser
            ? "bg-indigo-600 text-white"
            : "border border-slate-200 bg-white text-slate-800"
        }`}
      >
        {/* Sender */}
        <p
          className={`mb-2 text-xs font-semibold uppercase tracking-wide ${
            isUser
              ? "text-indigo-100"
              : "text-slate-400"
          }`}
        >
          {isUser ? "You" : "ArcPilot AI"}
        </p>

        {isUser ? (
          <p className="whitespace-pre-wrap break-words leading-7">
            {message.content}
          </p>
        ) : (
          <div className="prose prose-sm max-w-none break-words prose-headings:mb-2 prose-headings:mt-4 prose-p:my-2 prose-ul:my-2 prose-li:my-1 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-pre:rounded-lg prose-pre:bg-slate-900 prose-pre:p-4">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}

        {/* Timestamp */}
        <p
          className={`mt-3 text-right text-xs ${
            isUser
              ? "text-indigo-200"
              : "text-slate-400"
          }`}
        >
          {time}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600">
          <User
            size={20}
            className="text-white"
          />
        </div>
      )}
    </motion.div>
  );
}

export default ChatMessage;