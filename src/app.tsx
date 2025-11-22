import { Text } from "ink";
import { MainLayout } from "./layout/main";
import { AppProvider } from "./providers/app";

type Props = {
  channel: string | undefined;
};

const App = ({ channel = "stormix_dev" }: Props) => {
  return (
    <AppProvider channel={channel}>
      <MainLayout>
        <Text>
          Hello, <Text color='green'>{channel}</Text>
        </Text>
      </MainLayout>
    </AppProvider>
  );
};

export default App;
