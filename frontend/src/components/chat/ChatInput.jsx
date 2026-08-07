import { useState } from "react";
import { SendHorizonal } from "lucide-react";

function ChatInput({
  onSend,
  loading,
}) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || loading) {
      return;
    }

    onSend(message.trim());

    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-3 border-t border-slate-200 bg-white p-5"
    >
      <textarea
        rows={1}
        value={message}
        disabled={loading}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask ArcPilot about your treasury, bills, USDC payments..."
        className="flex-1 resize-none rounded-2xl border border-slate-300 px-5 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 disabled:bg-slate-100"
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            !e.shiftKey
          ) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
      />

      <button
        type="submit"
        disabled={loading || !message.trim()}
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        <SendHorizonal size={20} />
      </button>
    </form>
  );
}

export default ChatInput;