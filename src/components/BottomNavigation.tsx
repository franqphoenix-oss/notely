import styles from "@/styles/bottomNavigation.styles";
import { NavigationTab } from "@/types/navigation.types";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useThemeStore } from "@/store/useThemeStore";

interface BottomNavigationProps {
  activeTab: NavigationTab;
  onTabPress: (tab: NavigationTab) => void;
}

const tabs = [
  {
    id: "home" as const,
    label: "Home",
    icon: "home-outline" as const,
    activeIcon: "home" as const,
  },
  {
    id: "backup" as const,
    label: "Backup",
    icon: "cloud-upload-outline" as const,
    activeIcon: "cloud-upload" as const,
  },
  {
    id: "settings" as const,
    label: "Settings",
    icon: "settings-outline" as const,
    activeIcon: "settings" as const,
  },
];

export default function BottomNavigation({
  activeTab,
  onTabPress,
}: BottomNavigationProps) {
  const theme = useThemeStore((state) => state.theme);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
        },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
          >
            <Ionicons
              name={isActive ? tab.activeIcon : tab.icon}
              size={23}
              color={isActive ? theme.primary : theme.mutedText}
            />

            <Text
              style={[
                styles.label,
                { color: isActive ? theme.primary : theme.mutedText },
                isActive && styles.activeLabel,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
