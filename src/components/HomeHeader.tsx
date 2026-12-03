import styles from "@/styles/homeHeader.styles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useThemeStore } from "@/store/useThemeStore";

interface HomeHeaderProps {
  onPremiumPress: () => void;
  onMenuPress: () => void;
}

export default function HomeHeader({
  onPremiumPress,
  onMenuPress,
}: HomeHeaderProps) {
  const theme = useThemeStore((state) => state.theme);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.primaryText }]}>Notely</Text>

      <View style={styles.actions}>
        <Pressable
          onPress={onPremiumPress}
          style={styles.iconButton}
          accessibilityLabel="Premium"
        >
          <Ionicons name="diamond-outline" size={23} color={theme.primary} />
        </Pressable>

        <Pressable
          onPress={onMenuPress}
          style={styles.iconButton}
          accessibilityLabel="More options"
        >
          <Ionicons name="ellipsis-vertical" size={23} color={theme.primaryText} />
        </Pressable>
      </View>
    </View>
  );
}
