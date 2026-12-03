import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import styles from "@/styles/backupSuccess.styles";
import { shareBackupFile } from "@/utils/exportNote";

export default function BackupSuccessScreen() {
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
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={55} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>Backup Ready!</Text>
        <Text style={styles.description}>
          Your {count || "0"} notes have been exported successfully.
        </Text>

        <Pressable
          style={styles.primaryButton}
          onPress={() => void handleShare()}
        >
          <Ionicons name="share-social" size={19} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Share File</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.secondaryButtonText}>Done</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
