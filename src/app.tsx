import { MainLayout } from "./layout/main";
import { Providers } from "./providers";

type Props = {
  channel: string | undefined;
};

const App = ({ channel = "k4sen" }: Props) => {
  return (
    <Providers channel={channel}>
      <MainLayout />
    </Providers>
  );
};

export default App;
