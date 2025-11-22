import { Box, Text, useInput } from "ink";
import { useEffect, useMemo, useState } from "react";
import { INPUT_HEIGHT } from "@/constants";
import { useApp } from "@/providers/app";
import { useChat } from "@/providers/chat";
import { ChatMessage } from "./chat-message";

export const ChatContainer = () => {
  const { messages } = useChat();
  const { size } = useApp();

  const [scrollOffset, setScrollOffset] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);

  const borderSpace = 2; // Top and bottom borders of chat box
  const statusIndicatorHeight = 1; // Status indicator takes 1 row
  const availableHeight =
    size.rows - INPUT_HEIGHT - borderSpace - statusIndicatorHeight;

  useEffect(() => {
    if (autoScroll) {
      const maxOffset = Math.max(0, messages.length - availableHeight);
      setScrollOffset(maxOffset);
    }
  }, [messages.length, autoScroll, availableHeight]);

  const maxOffset = Math.max(0, messages.length - availableHeight);
  const startIndex = Math.min(scrollOffset, maxOffset);

  const visibleMessages = useMemo(() => {
    return messages.slice(startIndex, startIndex + availableHeight);
  }, [messages, startIndex, availableHeight]);

  useInput(
    (_input, key) => {
      if (key.upArrow) {
        setAutoScroll(false);
        setScrollOffset((prev) => Math.max(0, prev - 1));
      } else if (key.downArrow) {
        const newOffset = Math.min(maxOffset, scrollOffset + 1);
        setScrollOffset(newOffset);
        if (newOffset >= maxOffset) {
          setAutoScroll(true);
        }
      } else if (key.pageUp) {
        setAutoScroll(false);
        setScrollOffset((prev) => Math.max(0, prev - availableHeight));
      } else if (key.pageDown) {
        const newOffset = Math.min(maxOffset, scrollOffset + availableHeight);
        setScrollOffset(newOffset);
        if (newOffset >= maxOffset) {
          setAutoScroll(true);
        }
      } else if (key.return && !autoScroll) {
        // jump back to live view
        setAutoScroll(true);
        setScrollOffset(maxOffset);
      }
    },
    { isActive: true },
  );

  return (
    <Box flexDirection='column' height={availableHeight}>
      {visibleMessages.length === 0 ? (
        <Text dimColor>No messages yet...</Text>
      ) : (
        visibleMessages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg.message}
            username={msg.username}
            timestamp={msg.timestamp}
            color={msg.color}
          />
        ))
      )}
      {!autoScroll && messages.length > availableHeight && (
        <Box position='absolute'>
          <Text dimColor>
            [{startIndex + 1}-{startIndex + visibleMessages.length} of{" "}
            {messages.length}] Press Enter to jump to latest
          </Text>
        </Box>
      )}
    </Box>
  );
};
