import { TitledBox, titleStyles } from "@mishieck/ink-titled-box";
import { Box } from "ink";
import { ChatContainer } from "@/components/chat-container";
import { ChatInput } from "@/components/chat-input";
import { StatusIndicator } from "@/components/status-indicator";
import { INPUT_HEIGHT } from "@/constants";
import { useApp } from "@/providers/app";

export const MainLayout = () => {
  const { channel, size } = useApp();

  const chatHeight = size.rows - INPUT_HEIGHT;

  return (
    <Box width={size.columns} height={size.rows} flexDirection='column'>
      <TitledBox
        titles={[channel ?? "-"]}
        titleStyles={titleStyles.bold}
        borderStyle='single'
        width={size.columns}
        height={chatHeight}>
        <Box flexDirection='column' width={size.columns - 2}>
          <Box justifyContent='flex-end'>
            <StatusIndicator />
          </Box>
          <Box>
            <ChatContainer />
          </Box>
        </Box>
      </TitledBox>
      <TitledBox
        titles={["Send Message"]}
        titleStyles={titleStyles.bold}
        borderStyle='single'
        width={size.columns}
        height={INPUT_HEIGHT}>
        <ChatInput />
      </TitledBox>
    </Box>
  );
};
