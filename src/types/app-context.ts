export interface AppContextType {
  channel: string | undefined;
  size: {
    columns: number;
    rows: number;
  };
  exit: () => void;
}
