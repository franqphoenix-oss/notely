import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "@/styles/backupSuccess.styles";
import { shareBackupFile } from "@/utils/exportNote";
import { useThemeStore } from "@/store/useThemeStore";

export default function BackupSuccessScreen() {
  const theme = useThemeStore((state) => state.theme);
  const { uri, count } = useLocalSearchParams<{
    uri: string;
    count: string;
  }>();

  const handleShare = async () => {
    if (!uri) {
      Alert.alert("File unavailable", "The backup file could not be found.");
      return;
    }

    try {
      await shareBackupFile(uri);
    } catch (error) {
      Alert.alert(
        "Sharing failed",
        error instanceof Error
          ? error.message
          : "Unable to share your backup.",
      );
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View
        style={[
          styles.bottomDecoration,
          { backgroundColor: theme.secondaryBackground },
        ]}
      />
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <View style={styles.raysContainer}>
            <View style={[styles.ray, styles.rayTop, { backgroundColor: theme.primary }]} />
            <View style={[styles.ray, styles.rayTopRight, { backgroundColor: theme.primary }]} />
            <View style={[styles.ray, styles.rayRight, { backgroundColor: theme.primary }]} />
            <View style={[styles.ray, styles.rayBottomRight, { backgroundColor: theme.primary }]} />
            <View style={[styles.ray, styles.rayLeft, { backgroundColor: theme.primary }]} />
            <View style={[styles.ray, styles.rayTopLeft, { backgroundColor: theme.primary }]} />
          </View>

          <View
            style={[
              styles.successIcon,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons name="checkmark" size={48} color="#FFFFFF" />
          </View>
        </View>

        <Text style={[styles.title, { color: theme.primaryText }]}>Backup Ready!</Text>
        <Text style={[styles.description, { color: theme.secondaryText }]}>
          Your {count || "0"} notes have been exported successfully.
        </Text>

        <Pressable
          style={[styles.primaryButton, { backgroundColor: theme.primary }]}
          onPress={() => void handleShare()}
        >
          <Ionicons name="share-social" size={19} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Share File</Text>
        </Pressable>

        <Pressable
          style={[
            styles.secondaryButton,
            { borderColor: theme.primary },
          ]}
          onPress={() => router.back()}
        >
          <Text
            style={[
              styles.secondaryButtonText,
              { color: theme.primary },
            ]}
          >
            Done
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
