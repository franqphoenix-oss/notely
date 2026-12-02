export type NavigationTab = "home" | "backup" | "settings";

export interface NavigationItem {
  id: NavigationTab;
  label: string;
  icon: string;
  activeIcon: string;
}
