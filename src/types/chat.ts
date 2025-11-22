export interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  color?: string;
}

export interface ChatContextType {
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
}
