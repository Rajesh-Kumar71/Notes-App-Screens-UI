import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

import { NoteCard } from "./NoteCard";
import { notes } from "../data/notes";

type NotesListingScreenProps = {
  isDarkMode: boolean;
};

export function NotesListingScreen({ isDarkMode }: NotesListingScreenProps) {
  const [searchText, setSearchText] = useState("");

  const filteredNotes = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query) {
      return notes;
    }

    return notes.filter((note) => {
      return (
        note.title.toLowerCase().includes(query) ||
        note.preview.toLowerCase().includes(query) ||
        note.tag.toLowerCase().includes(query)
      );
    });
  }, [searchText]);

  return (
    <View style={styles.container}>
      <Text style={[styles.heading, isDarkMode && styles.darkHeading]}>
        My Notes
      </Text>

      <Text style={[styles.subheading, isDarkMode && styles.darkSubheading]}>
        Search and review your saved thoughts
      </Text>

      <TextInput
        style={[styles.searchInput, isDarkMode && styles.darkSearchInput]}
        placeholder="Search notes..."
        placeholderTextColor={isDarkMode ? "#94A3B8" : "#9CA3AF"}
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} isDarkMode={isDarkMode} />
        )}
        contentContainerStyle={styles.notesList}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text
              style={[styles.emptyTitle, isDarkMode && styles.darkEmptyTitle]}
            >
              No notes found
            </Text>

            <Text
              style={[styles.emptyText, isDarkMode && styles.darkEmptyText]}
            >
              Try searching with another keyword.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    width: "100%",
    flex: 1,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#111827",
  },

  darkHeading: {
    color: "#F8FAFC",
  },

  subheading: {
    marginTop: 6,
    fontSize: 15,
    color: "#6B7280",
  },

  darkSubheading: {
    color: "#CBD5E1",
  },

  searchInput: {
    marginTop: 18,
    height: 48,
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 15,
    color: "#111827",
  },

  darkSearchInput: {
    backgroundColor: "#1E293B",
    borderColor: "#334155",
    color: "#F8FAFC",
  },
  notesList: {
    paddingTop: 16,
    gap: 14,
    paddingBottom: 80,
  },

  emptyState: {
    marginTop: 24,
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  darkEmptyTitle: {
    color: "#F8FAFC",
  },

  emptyText: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },

  darkEmptyText: {
    color: "#CBD5E1",
  },
});
