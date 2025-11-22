import { Box, Text } from "ink";
import { useTwitch } from "@/providers/twitch";
import type { ConnectionStatus } from "@/types/twitch";

const getStatusColor = (status: ConnectionStatus): string => {
  switch (status) {
    case "connected":
      return "green";
    case "connecting":
      return "yellow";
    case "disconnected":
    case "error":
      return "red";
    default:
      return "gray";
  }
};

const getStatusText = (status: ConnectionStatus): string => {
  switch (status) {
    case "connected":
      return "● Connected";
    case "connecting":
      return "● Connecting...";
    case "disconnected":
      return "● Disconnected";
    case "error":
      return "● Error";
    default:
      return "● Unknown";
  }
};

export const StatusIndicator = () => {
  const { connectionStatus, error } = useTwitch();
  const color = getStatusColor(connectionStatus);
  const text = getStatusText(connectionStatus);

  return (
    <Box>
      <Text color={color}>{text}</Text>
      {error && <Text dimColor> - {error}</Text>}
    </Box>
  );
};
