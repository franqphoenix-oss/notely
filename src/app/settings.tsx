import { Ionicons } from "@expo/vector-icons";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BottomNavigation from "@/components/BottomNavigation";
import styles from "@/styles/settings.styles";
import { useNotesStore } from "@/store/useNotesStore";
import { useThemeStore } from "@/store/useThemeStore";
import type { NavigationTab } from "@/types/navigation.types";
import {
  createNotesBackupFile,
  exportNotesBackup,
} from "@/utils/exportNote";
import { parseNotelyBackup } from "@/utils/importBackup";

type IconName = keyof typeof Ionicons.glyphMap;

export default function SettingsScreen() {
  const [isImporting, setIsImporting] = useState(false);

  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const importNotes = useNotesStore((state) => state.importNotes);
  const clearAllNotes = useNotesStore((state) => state.clearAllNotes);
  const mode = useThemeStore((state) => state.mode);
  const theme = useThemeStore((state) => state.theme);
  const setThemeMode = useThemeStore((state) => state.setMode);
  const themeError = useThemeStore((state) => state.error);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  useEffect(() => {
    if (themeError) Alert.alert("Theme preference", themeError);
  }, [themeError]);

  const handleExport = async () => {
    try {
      if (notes.length === 0) {
        Alert.alert("No notes to export", "Create a note before exporting your backup.");
        return;
      }
      const uri = await createNotesBackupFile(notes);
      router.push({
        pathname: "/backup-success",
        params: { uri, count: String(notes.length) },
      });
    } catch (error) {
      Alert.alert(
        "Export failed",
        error instanceof Error ? error.message : "Unable to create your backup.",
      );
    }
  };

  const performImport = async (importedNotes: ReturnType<typeof parseNotelyBackup>) => {
    try {
      await importNotes(importedNotes);
      Alert.alert("Import complete", `${importedNotes.length} notes were imported successfully.`);
    } catch {
      Alert.alert("Import failed", "Your backup could not be imported. Your existing notes have been preserved.");
    }
  };

  const handleImport = async () => {
    if (isImporting) return;
    try {
      setIsImporting(true);
      const result = await File.pickFileAsync({ mimeTypes: ["application/json"] });
      if (result.canceled) return;
      const importedNotes = parseNotelyBackup(await result.result.text());
      Alert.alert(
        "Restore backup?",
        `${importedNotes.length} notes were found.\n\nMatching note IDs will be updated. Other existing notes will be preserved.`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Import", onPress: () => void performImport(importedNotes) },
        ],
      );
    } catch (error) {
      Alert.alert(
        "Import failed",
        error instanceof Error ? error.message : "Unable to read this backup file.",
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
              Alert.alert("Notes cleared", "All notes have been deleted successfully.");
            } catch {
              Alert.alert("Delete failed", "Unable to clear your notes.");
            }
          },
        },
      ],
    );
  };

  const handleAbout = () =>
    Alert.alert(
      "About Notely",
      "Notely\nVersion 1.0.0\n\nWrite. Save. Organize.\n\nA simple, offline-first note-taking application.",
    );

  const handleHelp = () =>
    Alert.alert(
      "Help & Support",
      "Notely Help\n\n• Create notes using the + button.\n• Notes save automatically while editing.\n• Use the pin option to keep important notes accessible.\n• Export your notes to create a backup.\n• Import a Notely JSON backup to restore notes.",
    );

  const handleNavigation = (tab: NavigationTab) => {
    if (tab === "home") router.replace("/");
    if (tab === "backup") {
      void exportNotesBackup(notes).catch((error: unknown) =>
        Alert.alert(
          "Export failed",
          error instanceof Error ? error.message : "Unable to export your notes.",
        ),
      );
    }
  };

  const renderRow = (
    icon: IconName,
    title: string,
    subtitle: string,
    onPress: () => void,
    danger = false,
    loading = false,
  ) => (
    <Pressable
      style={[
        styles.row,
        danger && styles.dangerRow,
        danger && {
          backgroundColor: theme.paleDanger,
          borderColor: theme.danger,
        },
        !danger && {
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        },
      ]}
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
    >
      <View
        style={[
          styles.iconTile,
          danger ? styles.dangerIconTile : styles.normalIconTile,
          danger && { backgroundColor: theme.paleDanger, borderColor: theme.danger },
          !danger && { backgroundColor: theme.palePrimary, borderColor: theme.palePrimary },
        ]}
      >
        {loading ? (
          <ActivityIndicator size="small" color={theme.primary} />
        ) : (
          <Ionicons
            name={icon}
            size={19}
            color={danger ? theme.danger : theme.primary}
          />
        )}
      </View>
      <View style={styles.rowContent}>
        <Text
          style={[
            styles.rowTitle,
            { color: danger ? theme.danger : theme.primaryText },
          ]}
        >
          {title}
        </Text>
        <Text style={[styles.rowSubtitle, { color: theme.secondaryText }]}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={17} color={theme.mutedText} />
    </Pressable>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right", "bottom"]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View style={[styles.headerIconTile, { backgroundColor: theme.palePrimary }]}>
            <Ionicons name="settings" size={22} color={theme.primary} />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: theme.primaryText }]}>Settings</Text>
            <Text style={[styles.headerSubtitle, { color: theme.secondaryText }]}>
              Customize your Notely experience
            </Text>
          </View>
        </View>

        <View style={[styles.darkModeCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View
            style={[
              styles.iconTile,
              styles.normalIconTile,
              { backgroundColor: theme.palePrimary },
            ]}
          >
            <Ionicons name="moon" size={19} color={theme.primary} />
          </View>
          <View style={styles.rowContent}>
            <Text style={[styles.rowTitle, { color: theme.primaryText }]}>Dark Mode</Text>
            <Text style={[styles.rowSubtitle, { color: theme.secondaryText }]}>
              Switch between light and dark theme
            </Text>
          </View>
          <Switch
            value={mode === "dark"}
            onValueChange={(enabled) => void setThemeMode(enabled ? "dark" : "light")}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <Text style={[styles.sectionLabel, { color: theme.secondaryText }]}>DATA MANAGEMENT</Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {renderRow("cloud-upload-outline", "Export All Notes", "Save a full backup (JSON)", handleExport)}
          {renderRow("cloud-download-outline", "Import Backup", "Restore from a backup file", handleImport, false, isImporting)}
        </View>

        <Text style={[styles.sectionLabel, { color: theme.secondaryText }]}>ABOUT & SUPPORT</Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {renderRow("information-circle-outline", "About Notely", "Version 1.0.0", handleAbout)}
          {renderRow("help-circle-outline", "Help & Support", "Get help or report issues", handleHelp)}
        </View>

        <Text style={[styles.sectionLabel, { color: theme.secondaryText }]}>DANGER ZONE</Text>
        {renderRow("trash-outline", "Clear All Notes", "Delete all notes permanently", handleClearAll, true)}

        {isLoading && <ActivityIndicator size="small" color={theme.primary} style={{ marginTop: 12 }} />}
      </ScrollView>

      <BottomNavigation activeTab="settings" onTabPress={handleNavigation} />
    </SafeAreaView>
  );
}
