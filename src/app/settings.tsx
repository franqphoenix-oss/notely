import { Ionicons } from "@expo/vector-icons";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BottomNavigation from "@/components/BottomNavigation";
import styles from "@/styles/settings.styles";
import { useNotesStore } from "@/store/useNotesStore";
import type { NavigationTab } from "@/types/navigation.types";
import {
  createNotesBackupFile,
  exportNotesBackup,
} from "@/utils/exportNote";
import { parseNotelyBackup } from "@/utils/importBackup";

export default function SettingsScreen() {
  const [isImporting, setIsImporting] = useState(false);

  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const importNotes = useNotesStore((state) => state.importNotes);
  const clearAllNotes = useNotesStore((state) => state.clearAllNotes);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  const handleExport = async () => {
    try {
      if (notes.length === 0) {
        Alert.alert(
          "No notes to export",
          "Create a note before exporting your backup.",
        );
        return;
      }

      const uri = await createNotesBackupFile(notes);

      router.push({
        pathname: "/backup-success",
        params: {
          uri,
          count: String(notes.length),
        },
      });
    } catch (error) {
      Alert.alert(
        "Export failed",
        error instanceof Error
          ? error.message
          : "Unable to create your backup.",
      );
    }
  };

  const performImport = async (importedNotes: ReturnType<
    typeof parseNotelyBackup
  >) => {
    try {
      await importNotes(importedNotes);
      Alert.alert(
        "Import complete",
        `${importedNotes.length} notes were imported successfully.`,
      );
    } catch {
      Alert.alert(
        "Import failed",
        "Your backup could not be imported. Your existing notes have been preserved.",
      );
    }
  };

  const handleImport = async () => {
    if (isImporting) return;

    try {
      setIsImporting(true);
      const result = await File.pickFileAsync({
        mimeTypes: ["application/json"],
      });

      if (result.canceled) return;

      const content = await result.result.text();
      const importedNotes = parseNotelyBackup(content);

      Alert.alert(
        "Restore backup?",
        `${importedNotes.length} notes were found.\n\nMatching note IDs will be updated. Other existing notes will be preserved.`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Import",
            onPress: () => {
              void performImport(importedNotes);
            },
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        "Import failed",
        error instanceof Error
          ? error.message
          : "Unable to read this backup file.",
      );
    } finally {
      setIsImporting(false);
    }
  };

  const handleClearAll = () => {
    if (notes.length === 0) {
      Alert.alert("No notes", "There are no notes to delete.");
      return;
    }

    Alert.alert(
      "Clear all notes?",
      "This will permanently delete every note stored on this device. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete all",
          style: "destructive",
          onPress: async () => {
            try {
              await clearAllNotes();
              Alert.alert(
                "Notes cleared",
                "All notes have been deleted successfully.",
              );
            } catch {
              Alert.alert("Delete failed", "Unable to clear your notes.");
            }
          },
        },
      ],
    );
  };

  const handleAbout = () => {
    Alert.alert(
      "About Notely",
      "Notely\nVersion 1.0.0\n\nWrite. Save. Organize.\n\nA simple, offline-first note-taking application.",
    );
  };

  const handleHelp = () => {
    Alert.alert(
      "Help & Support",
      "Notely Help\n\n• Create notes using the + button.\n• Notes save automatically while editing.\n• Use the pin option to keep important notes accessible.\n• Export your notes to create a backup.\n• Import a Notely JSON backup to restore notes.",
    );
  };

  const handleNavigation = (tab: NavigationTab) => {
    if (tab === "home") router.replace("/");
    if (tab === "backup") {
      void exportNotesBackup(notes).catch((error: unknown) => {
        Alert.alert(
          "Export failed",
          error instanceof Error
            ? error.message
            : "Unable to export your notes.",
        );
      });
    }
  };

  const renderRow = (
    icon: keyof typeof Ionicons.glyphMap,
    title: string,
    subtitle: string,
    onPress: () => void,
    danger = false,
    loading = false,
    iconColor?: string,
  ) => (
    <Pressable
      style={styles.row}
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
    >
      <View style={styles.rowIcon}>
        {loading ? (
          <ActivityIndicator size="small" color="#2563EB" />
        ) : (
          <Ionicons
            name={icon}
            size={20}
            color={
              iconColor ??
              (danger ? "#DC2626" : "#2563EB")
            }
          />
        )}
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowTitle, danger && styles.dangerTitle]}>
          {title}
        </Text>
        <Text style={styles.rowSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={17}
        color="#111827"
        style={styles.chevron}
      />
    </Pressable>
  );

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <View style={styles.header}>
        <Ionicons
          name="settings"
          size={20}
          color="#111827"
          style={styles.headerIcon}
        />
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.settingsList}>
          {renderRow(
            "cloud-upload-outline",
            "Export All Notes",
            "Save a full backup (JSON)",
            handleExport,
          )}
          {renderRow(
            "cloud-download-outline",
            "Import Backup",
            "Restore from a backup file",
            handleImport,
            false,
            isImporting,
          )}
          {renderRow(
            "information-circle-outline",
            "About Notely",
            "Version 1.0.0",
            handleAbout,
            false,
            false,
            "#344054",
          )}
          {renderRow(
            "help-circle-outline",
            "Help & Support",
            "Get help or report issues",
            handleHelp,
            false,
            false,
            "#344054",
          )}
          {renderRow(
            "trash-outline",
            "Clear All Notes",
            "Delete all notes permanently",
            handleClearAll,
            true,
          )}
        </View>

        {isLoading && (
          <ActivityIndicator
            size="small"
            color="#2563EB"
            style={{ marginTop: 20 }}
          />
        )}
      </ScrollView>

      <BottomNavigation
        activeTab="settings"
        onTabPress={handleNavigation}
      />
    </SafeAreaView>
  );
}
