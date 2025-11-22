import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import type { ChatContextType, ChatMessage } from "@/types/chat";

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const MAX_MESSAGES = 10000;
const BATCH_SIZE = 50;
const BATCH_DELAY_MS = 32;

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messageQueueRef = useRef<ChatMessage[]>([]);
  const batchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const trimMessages = useCallback((msgs: ChatMessage[]): ChatMessage[] => {
    if (msgs.length <= MAX_MESSAGES) {
      return msgs;
    }
    return msgs.slice(-MAX_MESSAGES);
  }, []);

  const flushBatch = useCallback(() => {
    if (messageQueueRef.current.length === 0) {
      return;
    }

    const batch = messageQueueRef.current;
    messageQueueRef.current = [];

    setMessages((prev) => {
      const updated = [...prev, ...batch];
      return trimMessages(updated);
    });

    batchTimeoutRef.current = null;
  }, [trimMessages]);

  const addMessage = useCallback(
    (message: ChatMessage) => {
      messageQueueRef.current.push(message);

      if (messageQueueRef.current.length >= BATCH_SIZE) {
        if (batchTimeoutRef.current) {
          clearTimeout(batchTimeoutRef.current);
          batchTimeoutRef.current = null;
        }
        flushBatch();
        return;
      }

      if (!batchTimeoutRef.current) {
        batchTimeoutRef.current = setTimeout(flushBatch, BATCH_DELAY_MS);
      }
    },
    [flushBatch],
  );

  const clearMessages = useCallback(() => {
    messageQueueRef.current = [];
    if (batchTimeoutRef.current) {
      clearTimeout(batchTimeoutRef.current);
      batchTimeoutRef.current = null;
    }
    setMessages([]);
  }, []);

  return (
    <ChatContext.Provider value={{ messages, addMessage, clearMessages }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};
