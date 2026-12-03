import styles from "@/styles/searchBar.styles";
import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";
import { useThemeStore } from "@/store/useThemeStore";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  const theme = useThemeStore((state) => state.theme);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.palePrimary },
      ]}
    >
      <Ionicons name="search-outline" size={21} color={theme.secondaryText} />

      <TextInput
        style={[styles.input, { color: theme.primaryText }]}
        placeholder="Search notes..."
        placeholderTextColor={theme.mutedText}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
    </View>
  );
}
