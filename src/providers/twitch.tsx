import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { type ChatUserstate, Client } from "tmi.js";
import type { ConnectionStatus, TwitchContextType } from "@/types/twitch";
import { useApp } from "./app";
import { useChat } from "./chat";

const TwitchContext = createContext<TwitchContextType | undefined>(undefined);

export const TwitchProvider = ({ children }: { children: ReactNode }) => {
  const { addMessage } = useChat();
  const { channel } = useApp();
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");
  const [error, setError] = useState<string | null>(null);

  const client = useMemo(() => {
    return new Client({
      channels: [channel ?? ""],
    });
  }, [channel]);

  const onMessage = useCallback(
    (
      _channel: string,
      userstate: ChatUserstate,
      message: string,
      self: boolean,
    ) => {
      if (self || !userstate.username) return;
      addMessage({
        id: userstate.id ?? crypto.randomUUID(),
        username: userstate.username ?? "",
        message,
        color: userstate.color ?? "#9999ff",
        timestamp: new Date(),
      });
    },
    [addMessage],
  );

  useEffect(() => {
    if (!channel) {
      setConnectionStatus("disconnected");
      return;
    }

    setConnectionStatus("connecting");
    setError(null);

    const handleConnected = () => {
      setConnectionStatus("connected");
      setError(null);
    };

    const handleDisconnected = () => {
      setConnectionStatus("disconnected");
    };

    const handleReconnect = () => {
      setConnectionStatus("connecting");
      setError(null);
    };

    const handleError = (err: Error) => {
      setConnectionStatus("error");
      setError(err.message);
    };

    client.on("connected", handleConnected);
    client.on("disconnected", handleDisconnected);
    client.on("reconnect", handleReconnect);
    client.on("message", onMessage);

    client.connect().catch((err: Error) => {
      handleError(err);
    });

    return () => {
      client.removeListener("connected", handleConnected);
      client.removeListener("disconnected", handleDisconnected);
      client.removeListener("reconnect", handleReconnect);
      client.removeListener("message", onMessage);
      client.disconnect().catch(() => {});
    };
  }, [client, onMessage, channel]);

  return (
    <TwitchContext.Provider value={{ client, connectionStatus, error }}>
      {children}
    </TwitchContext.Provider>
  );
};

export const useTwitch = () => {
  const context = useContext(TwitchContext);
  if (!context) {
    throw new Error("useTwitch must be used within a TwitchProvider");
  }
  return context;
};
