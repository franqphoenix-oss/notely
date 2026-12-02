import styles from "@/styles/homeHeader.styles";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface HomeHeaderProps {
  onPremiumPress: () => void;
  onMenuPress: () => void;
}

export default function HomeHeader({
  onPremiumPress,
  onMenuPress,
}: HomeHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notely</Text>

      <View style={styles.actions}>
        <Pressable
          onPress={onPremiumPress}
          style={styles.iconButton}
          accessibilityLabel="Premium"
        >
          <Ionicons name="diamond-outline" size={23} color="#2563EB" />
        </Pressable>

        <Pressable
          onPress={onMenuPress}
          style={styles.iconButton}
          accessibilityLabel="More options"
        >
          <Ionicons name="ellipsis-vertical" size={23} color="#111827" />
        </Pressable>
      </View>
    </View>
  );
}
