import { useEffect, useRef } from "react";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import EmptyChat from "./EmptyChat";
import TypingIndicator from "./TypingIndicator";

function ChatWindow({
  messages,
  loading,
  onSend,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="flex h-[calc(100vh-180px)] flex-col rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <EmptyChat
            onSuggestionClick={onSend}
          />
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
              />
            ))}

            {loading && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <ChatInput
        onSend={onSend}
        loading={loading}
      />
    </div>
  );
}

export default ChatWindow;