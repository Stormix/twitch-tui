import { Box, Text } from "ink";
import { useApp } from "@/providers/app";
import { formatTime } from "@/utils/date";

interface ChatMessageProps {
  message: string;
  username: string;
  timestamp: Date;
  color?: string;
}
export const ChatMessage = ({
  message,
  username,
  timestamp,
  color,
}: ChatMessageProps) => {
  const { size } = useApp();
  return (
    <Box width={size.columns - 2}>
      <Text dimColor>[{formatTime(timestamp)}] </Text>
      <Text color={color || "cyan"}>{username}: </Text>
      <Text>{message}</Text>
    </Box>
  );
};
