import type { ReactNode } from "react";
import { AppProvider } from "./app";
import { ChatProvider } from "./chat";
import { TwitchProvider } from "./twitch";

export const Providers = ({
  channel,
  children,
}: {
  channel: string | undefined;
  children: ReactNode;
}) => {
  return (
    <AppProvider channel={channel}>
      <ChatProvider>
        <TwitchProvider>{children}</TwitchProvider>
      </ChatProvider>
    </AppProvider>
  );
};
