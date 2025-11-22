import { TitledBox, titleStyles } from "@mishieck/ink-titled-box";
import { useApp } from "../providers/app";

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const { channel, size } = useApp();
  return (
    <TitledBox
      titles={[channel ?? "-"]}
      titleStyles={titleStyles.bold}
      borderStyle='single'
      width={size.columns}
      height={size.rows}>
      {children}
    </TitledBox>
  );
};
