import type { Client } from "tmi.js";

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

export interface TwitchContextType {
  client: Client;
  connectionStatus: ConnectionStatus;
  error: string | null;
}
