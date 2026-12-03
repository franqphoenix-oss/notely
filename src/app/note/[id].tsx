import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useNotesStore } from "@/store/useNotesStore";
import type { Note } from "@/types/note.types";
import { exportNoteAsMarkdown } from "@/utils/exportNote";

import styles from "@/styles/editor.styles";

type Draft = {
  title: string;
  body: string;
};

function sameDraft(a: Draft, b: Draft): boolean {
  return a.title === b.title && a.body === b.body;
}

export default function NoteEditorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const note = useNotesStore((state) =>
    state.notes.find((item) => item.id === id),
  );

  const isLoading = useNotesStore((state) => state.isLoading);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const updateNote = useNotesStore((state) => state.updateNote);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const togglePin = useNotesStore((state) => state.togglePin);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Saved");
  const [saveError, setSaveError] = useState<string | null>(null);

  const draftRef = useRef<Draft>({ title: "", body: "" });
  const savedRef = useRef<Draft>({ title: "", body: "" });
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());

  const noteId = note?.id;

  // Load the database if this route was opened without a loaded note.
  useEffect(() => {
    if (!note) {
      void loadNotes();
    }
  }, [note, loadNotes]);

  // Initialize the editor when its note becomes available.
  useEffect(() => {
    if (!note) return;

    const initialDraft = {
      title: note.title,
      body: note.body,
    };

    setTitle(initialDraft.title);
    setBody(initialDraft.body);

    draftRef.current = initialDraft;
    savedRef.current = initialDraft;

    setIsReady(true);
    setSaveStatus("Saved");
    setSaveError(null);
  }, [noteId]);

  // Keep the latest draft available to save operations and unmount cleanup.
  useEffect(() => {
    draftRef.current = { title, body };
  }, [title, body]);

  const saveDraft = useCallback(async () => {
    if (!noteId || !isReady) return;

    const snapshot = { ...draftRef.current };

    if (sameDraft(snapshot, savedRef.current)) return;

    setSaveStatus("Saving...");
    setSaveError(null);

    const task = saveQueueRef.current.then(async () => {
      if (sameDraft(snapshot, savedRef.current)) return;

      await updateNote(noteId, snapshot);
      savedRef.current = snapshot;
    });

    saveQueueRef.current = task.catch((error: unknown) => {
      const message =
        error instanceof Error ? error.message : "Unable to save this note.";

      setSaveStatus("Save failed");
      setSaveError(message);
    });

    await task;

    if (sameDraft(snapshot, draftRef.current)) {
      setSaveStatus("Saved");
    }
  }, [noteId, isReady, updateNote]);

  // Automatically save after the user pauses typing.
  useEffect(() => {
    if (!isReady || !noteId) return;

    const currentDraft = { title, body };

    if (sameDraft(currentDraft, savedRef.current)) return;

    setSaveStatus("Unsaved");

    const timer = setTimeout(() => {
      void saveDraft();
    }, 700);

    return () => clearTimeout(timer);
  }, [title, body, isReady, noteId, saveDraft]);

  // Flush any remaining changes when leaving the editor,
  // including when Android's system Back button is used.
  useEffect(() => {
    return () => {
      void saveDraft();
    };
  }, [saveDraft]);

  const handleBack = async () => {
    try {
      await saveDraft();
      router.back();
    } catch {
      Alert.alert(
        "Couldn't save",
        "Your latest changes could not be saved. Please try again.",
      );
    }
  };

  const handleSave = async () => {
    try {
      await saveDraft();
      Keyboard.dismiss();
    } catch {
      Alert.alert(
        "Couldn't save",
        "Your latest changes could not be saved. Please try again.",
      );
    }
  };

  const handleDelete = () => {
    if (!note) return;

    Alert.alert(
      "Delete note?",
      "This note will be permanently removed from this device.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteNote(note.id);
              router.back();
            } catch {
              Alert.alert("Delete failed", "Unable to delete this note.");
            }
          },
        },
      ],
    );
  };

  const handleExport = async () => {
    if (!note) return;

    try {
      await saveDraft();

      const latestNote: Note = {
        ...note,
        title: draftRef.current.title,
        body: draftRef.current.body,
      };

      await exportNoteAsMarkdown(latestNote);
    } catch {
      Alert.alert("Export failed", "Unable to export this note.");
    }
  };

  const handleMoreOptions = () => {
    if (!note) return;

    Alert.alert("Note options", "Choose an action", [
      {
        text: note.isPinned ? "Unpin note" : "Pin note",
        onPress: () => {
          void togglePin(note.id).catch(() => {
            Alert.alert("Notely", "Unable to update the pin.");
          });
        },
      },
      {
        text: "Export as Markdown",
        onPress: () => {
          void handleExport();
        },
      },
      {
        text: "Delete note",
        style: "destructive",
        onPress: handleDelete,
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  if (!note && isLoading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading note...</Text>
      </SafeAreaView>
    );
  }

  if (!note) {
    return (
      <SafeAreaView style={styles.centered}>
        <Ionicons name="document-text-outline" size={42} color="#98A2B3" />
        <Text style={styles.missingTitle}>Note not found</Text>
        <Text style={styles.missingText}>
          This note may have been deleted or is unavailable.
        </Text>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Return to Home</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.toolbar}>
        <Pressable
          style={styles.toolbarButton}
          onPress={() => void handleBack()}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={23} color="#111827" />
        </Pressable>

        <View style={styles.saveIndicator}>
          <View
            style={[
              styles.saveDot,
              saveStatus === "Saved" && styles.savedDot,
              saveStatus === "Save failed" && styles.failedDot,
            ]}
          />
          <Text style={styles.saveText}>{saveStatus}</Text>
        </View>

        <Pressable
          style={styles.toolbarButton}
          onPress={() => void handleSave()}
          accessibilityLabel="Save note"
        >
          <Ionicons name="checkmark" size={25} color="#2563EB" />
        </Pressable>

        <Pressable
          style={styles.toolbarButton}
          onPress={handleMoreOptions}
          accessibilityLabel="More note options"
        >
          <Ionicons name="ellipsis-vertical" size={22} color="#111827" />
        </Pressable>
      </View>

      {saveError && (
        <Pressable style={styles.errorBanner} onPress={() => void saveDraft()}>
          <Text style={styles.errorText}>{saveError} Tap here to retry.</Text>
        </Pressable>
      )}

      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.editorScroll}
          contentContainerStyle={styles.editorContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TextInput
            style={styles.titleInput}
            placeholder="Untitled note"
            placeholderTextColor="#98A2B3"
            value={title}
            onChangeText={setTitle}
            multiline
            maxLength={160}
            textAlignVertical="top"
            editable={isReady}
            accessibilityLabel="Note title"
          />

          <View style={styles.metadataRow}>
            <Ionicons name="time-outline" size={15} color="#98A2B3" />
            <Text style={styles.metadataText}>
              {note.isPinned ? "Pinned note" : "Your personal notes"}
            </Text>
          </View>

          <TextInput
            style={styles.bodyInput}
            placeholder="Start writing something..."
            placeholderTextColor="#A0A7B4"
            value={body}
            onChangeText={setBody}
            multiline
            textAlignVertical="top"
            editable={isReady}
            scrollEnabled={false}
            accessibilityLabel="Note content"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
