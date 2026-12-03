import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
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
import HomeHeader from "@/components/HomeHeader";
import NoteCard from "@/components/NoteCard";
import SearchBar from "@/components/SearchBar";

import { router } from "expo-router";

import { useNotesStore } from "@/store/useNotesStore";
import type { NavigationTab } from "@/types/navigation.types";
import type { Note } from "@/types/note.types";

import styles from "@/styles/home.styles";
import { exportNoteAsMarkdown, exportNotesBackup } from "@/utils/exportNote";
import { useThemeStore } from "@/store/useThemeStore";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const theme = useThemeStore((state) => state.theme);

  const notes = useNotesStore((state) => state.notes);
  const isLoading = useNotesStore((state) => state.isLoading);
  const error = useNotesStore((state) => state.error);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const togglePin = useNotesStore((state) => state.togglePin);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const addNote = useNotesStore((state) => state.addNote);

  const handleExportNote = async (note: Note) => {
    try {
      await exportNoteAsMarkdown(note);
    } catch (exportError) {
      Alert.alert(
        "Export failed",
        exportError instanceof Error
          ? exportError.message
          : "Unable to export this note.",
      );
    }
  };

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  useEffect(() => {
    if (error) {
      Alert.alert("Notely", error);
    }
  }, [error]);

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return notes
      .filter((note) => {
        if (!query) return true;

        return (
          note.title.toLowerCase().includes(query) ||
          note.body.toLowerCase().includes(query)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
  }, [notes, searchQuery]);

  const pinnedNotes = filteredNotes.filter((note) => note.isPinned);
  const recentNotes = filteredNotes.filter((note) => !note.isPinned);

  const handleTogglePin = async (id: string) => {
    try {
      await togglePin(id);
    } catch {
      // The store records the error for the screen to display.
    }
  };

  const handleCreateNote = async () => {
    try {
      const note = await addNote();

      router.push({
        pathname: "/note/[id]",
        params: { id: note.id },
      });
    } catch {
      Alert.alert("Couldn't create note", "Please try again.");
    }
  };

  const handleDeleteNote = (note: Note) => {
    Alert.alert(
      "Delete note?",
      `Are you sure you want to delete "${note.title || "Untitled"}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            void deleteNote(note.id).catch(() => {
              // The store records the error for the screen to display.
            });
          },
        },
      ],
    );
  };

  const handleNotePress = (note: Note) => {
    router.push({
      pathname: "/note/[id]",
      params: { id: note.id },
    });
  };

  const handleExportBackup = async () => {
    try {
      await exportNotesBackup(notes);
    } catch (exportError) {
      Alert.alert(
        "Export failed",
        exportError instanceof Error
          ? exportError.message
          : "Unable to export your notes.",
      );
    }
  };

  const handleNavigation = (tab: NavigationTab) => {
    if (tab === "backup") {
      void handleExportBackup();
    }

    if (tab === "settings") {
      router.push("/settings");
    }
  };

  const renderSection = (
    title: string,
    icon: keyof typeof Ionicons.glyphMap,
    sectionNotes: Note[],
    sectionType: "pinned" | "recent",
  ) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleContainer}>
          <Ionicons name={icon} size={19} color={theme.primary} />
          <Text style={[styles.sectionTitle, { color: theme.primaryText }]}>{title}</Text>
        </View>
      </View>

      {sectionNotes.length > 0 ? (
        sectionNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onTogglePin={handleTogglePin}
            onDelete={handleDeleteNote}
            onExport={handleExportNote}
            onPress={handleNotePress}
          />
        ))
      ) : (
        <Text style={[styles.emptyText, { color: theme.mutedText }]}>
          {searchQuery
            ? "No matching notes found."
            : `No ${sectionType} notes yet.`}
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={["top", "left", "right", "bottom"]}
    >
      <HomeHeader
        onPremiumPress={() =>
          Alert.alert(
            "Notely Premium",
            "Premium features are not available yet.",
          )
        }
        onMenuPress={() =>
          Alert.alert("More options", "Additional options will be added later.")
        }
      />

      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Pressable style={styles.backupButton} onPress={handleExportBackup}>
          <Ionicons name="cloud-upload-outline" size={21} color="#FFFFFF" />
          <Text style={styles.backupButtonText}>Export Backup</Text>
        </Pressable>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#2563EB"
            style={{ marginTop: 30 }}
          />
        ) : (
          <>
            {renderSection("Pinned Notes", "pin", pinnedNotes, "pinned")}
            {renderSection(
              "Recent Notes",
              "time-outline",
              recentNotes,
              "recent",
            )}
          </>
        )}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => void handleCreateNote()}
        accessibilityLabel="Create new note"
      >
        <Ionicons name="add" size={31} color="#FFFFFF" />
      </Pressable>

      <BottomNavigation activeTab="home" onTabPress={handleNavigation} />
    </SafeAreaView>
  );
}
