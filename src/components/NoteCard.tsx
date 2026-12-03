import { Ionicons } from "@expo/vector-icons";
import { Alert, Pressable, Text, View } from "react-native";

import styles from "@/styles/noteCard.styles";
import type { Note } from "@/types/note.types";
import { useThemeStore } from "@/store/useThemeStore";

interface NoteCardProps {
  note: Note;
  onTogglePin: (id: string) => void;
  onDelete: (note: Note) => void;
  onExport: (note: Note) => void;
  onPress: (note: Note) => void;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Recently updated";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

export default function NoteCard({
  note,
  onTogglePin,
  onDelete,
  onExport,
  onPress,
}: NoteCardProps) {
  const theme = useThemeStore((state) => state.theme);

  const handleMenuPress = () => {
    Alert.alert(note.title || "Untitled", "Choose an action", [
      {
        text: note.isPinned ? "Unpin note" : "Pin note",
        onPress: () => onTogglePin(note.id),
      },
      {
        text: "Delete note",
        style: "destructive",
        onPress: () => onDelete(note),
      },
      {
        text: "Export as Markdown",
        onPress: () => onExport(note),
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  return (
    <Pressable
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          shadowColor: theme.background,
        },
      ]}
      onPress={() => onPress(note)}
    >
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: theme.primaryText }]} numberOfLines={1}>
          {note.title || "Untitled"}
        </Text>

        <View style={styles.actions}>
          {note.isPinned && <Ionicons name="pin" size={17} color={theme.primary} />}

          <Pressable
            onPress={handleMenuPress}
            hitSlop={10}
            accessibilityLabel="Note options"
          >
            <Ionicons name="ellipsis-horizontal" size={21} color={theme.secondaryText} />
          </Pressable>
        </View>
      </View>

      <Text style={[styles.preview, { color: theme.secondaryText }]} numberOfLines={2}>
        {note.body || "No additional text"}
      </Text>

      <View style={styles.dateRow}>
        <Ionicons name="calendar-outline" size={14} color={theme.mutedText} />
        <Text style={[styles.date, { color: theme.mutedText }]}>{formatDate(note.updatedAt)}</Text>
      </View>
    </Pressable>
  );
}
