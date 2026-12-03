export type ThemeMode = "light" | "dark";

export interface ThemeTokens {
  background: string;
  secondaryBackground: string;
  card: string;
  elevatedCard: string;
  primaryText: string;
  secondaryText: string;
  mutedText: string;
  border: string;
  primary: string;
  danger: string;
  palePrimary: string;
  paleDanger: string;
  statusBar: "dark" | "light";
}

export const lightTheme: ThemeTokens = {
  background: "#FFFFFF",
  secondaryBackground: "#F8F9FA",
  card: "#FFFFFF",
  elevatedCard: "#FFFFFF",
  primaryText: "#111827",
  secondaryText: "#667085",
  mutedText: "#98A2B3",
  border: "#E5E7EB",
  primary: "#2563EB",
  danger: "#DC2626",
  palePrimary: "#EFF6FF",
  paleDanger: "#FEF3F2",
  statusBar: "dark",
};

export const darkTheme: ThemeTokens = {
  background: "#101828",
  secondaryBackground: "#182230",
  card: "#1D2939",
  elevatedCard: "#253247",
  primaryText: "#F9FAFB",
  secondaryText: "#D0D5DD",
  mutedText: "#98A2B3",
  border: "#344054",
  primary: "#60A5FA",
  danger: "#F97066",
  palePrimary: "#1E3A5F",
  paleDanger: "#3D2424",
  statusBar: "light",
};
