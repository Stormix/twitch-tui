import { useInput } from "ink";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { ENTER_ALT_SCREEN_MODE, EXIT_ALT_SCREEN_MODE } from "@/constants";
import type { AppContextType } from "@/types/app-context";

const AppContext = createContext<AppContextType>({
  channel: undefined,
  size: {
    columns: process.stdout.columns,
    rows: process.stdout.rows,
  },
  exit: () => {},
});

export const AppProvider = ({
  channel,
  children,
}: {
  channel: string | undefined;
  children: ReactNode;
}) => {
  const [size, setSize] = useState<AppContextType["size"]>({
    columns: process.stdout.columns,
    rows: process.stdout.rows,
  });

  const onResize = useCallback(() => {
    setSize({
      columns: process.stdout.columns,
      rows: process.stdout.rows,
    });
  }, []);

  const exit = useCallback(() => {
    process.stdout.write(EXIT_ALT_SCREEN_MODE);
    process.stdout.off("resize", onResize);
    process.exit(0);
  }, [onResize]);

  useInput((input, key) => {
    if (input === "q" || key.escape) {
      exit();
    }
  });

  useEffect(() => {
    process.stdout.on("resize", onResize);
    process.stdout.write(ENTER_ALT_SCREEN_MODE);
    return () => {
      process.stdout.write(EXIT_ALT_SCREEN_MODE);
      process.stdout.off("resize", onResize);
    };
  }, [onResize]);

  return (
    <AppContext.Provider value={{ channel, size, exit }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
