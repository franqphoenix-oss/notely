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
      <View style={styles.bottomDecoration} />
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <View style={styles.raysContainer}>
            <View style={[styles.ray, styles.rayTop]} />
            <View style={[styles.ray, styles.rayTopRight]} />
            <View style={[styles.ray, styles.rayRight]} />
            <View style={[styles.ray, styles.rayBottomRight]} />
            <View style={[styles.ray, styles.rayLeft]} />
            <View style={[styles.ray, styles.rayTopLeft]} />
          </View>

          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={48} color="#FFFFFF" />
          </View>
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
