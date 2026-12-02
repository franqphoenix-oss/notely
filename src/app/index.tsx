import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BottomNavigation from "@/components/BottomNavigation";
import HomeHeader from "@/components/HomeHeader";
import NoteCard from "@/components/NoteCard";
import SearchBar from "@/components/SearchBar";

import { sampleNotes } from "@/data/sampleNotes";
import { NavigationTab } from "@/types/navigation.types";
import { Note } from "@/types/note.types";

import styles from "@/styles/home.styles";

export default function HomeScreen() {
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<NavigationTab>("home");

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

  const togglePin = (id: string) => {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note,
      ),
    );
  };

  const handleNotePress = (note: Note) => {
    Alert.alert(
      note.title,
      "The note editor will be connected in the next implementation stage.",
      [{ text: "OK" }],
    );
  };

  const handleNavigation = (tab: NavigationTab) => {
    setActiveTab(tab);

    if (tab === "backup") {
      Alert.alert(
        "Backup",
        "Backup management will be connected when we implement the backup screen.",
      );
    }

    if (tab === "settings") {
      Alert.alert("Settings", "Settings will be implemented in a later stage.");
    }
  };

  const handleExportBackup = () => {
    Alert.alert(
      "Export Backup",
      "JSON backup export will be connected when we integrate the existing export utility.",
    );
  };

  const renderSection = (
    title: string,
    icon: keyof typeof Ionicons.glyphMap,
    sectionNotes: Note[],
    sectionType: "pinned" | "recent",
  ) => {
    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <Ionicons name={icon} size={19} color="#2563EB" />

            <Text style={styles.sectionTitle}>{title}</Text>
          </View>

          <Pressable
            onPress={() =>
              Alert.alert(
                title,
                `The full ${sectionType} notes view will be implemented later.`,
              )
            }
          >
            <Text style={styles.seeAll}>See all →</Text>
          </Pressable>
        </View>

        {sectionNotes.length > 0 ? (
          sectionNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onTogglePin={togglePin}
              onPress={handleNotePress}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>
            {searchQuery
              ? "No matching notes found."
              : `No ${sectionType} notes yet.`}
          </Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <HomeHeader
        onPremiumPress={() =>
          Alert.alert("Notely Premium", "Premium features will be added later.")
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

        {renderSection("Pinned Notes", "pin", pinnedNotes, "pinned")}

        {renderSection("Recent Notes", "time-outline", recentNotes, "recent")}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() =>
          Alert.alert(
            "New Note",
            "The note editor will be connected in the next implementation stage.",
          )
        }
        accessibilityLabel="Create new note"
      >
        <Ionicons name="add" size={31} color="#FFFFFF" />
      </Pressable>

      <BottomNavigation activeTab={activeTab} onTabPress={handleNavigation} />
    </SafeAreaView>
  );
}
