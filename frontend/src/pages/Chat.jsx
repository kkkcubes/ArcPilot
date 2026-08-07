import { motion } from "framer-motion";

import PageHeader from "../components/common/page/PageHeader";
import ChatWindow from "../components/chat/ChatWindow";
import useChat from "../hooks/useChat";

function Chat() {
  const {
    messages,
    loading,
    sendMessage,
  } = useChat();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="space-y-8"
    >
      <PageHeader
        title="AI Treasury Assistant"
        subtitle="Ask questions about your treasury, bills and USDC payments."
      />

      <ChatWindow
        messages={messages}
        loading={loading}
        onSend={sendMessage}
      />
    </motion.div>
  );
}

export default Chat;