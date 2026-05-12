import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Note } from "../data/notes";

type NoteCardProps = {
  note: Note;
  isDarkMode: boolean;
};

export function NoteCard({ note, isDarkMode }: NoteCardProps) {
  return (
    <Pressable
      style={StyleSheet.flatten([
        styles.card,
        isDarkMode ? styles.darkCard : null,
      ])}
    >
      <View>
        <Text style={[styles.title, isDarkMode && styles.darkTitle]}>
          {note.title}
        </Text>

        <Text style={[styles.preview, isDarkMode && styles.darkPreview]}>
          {note.preview}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.date, isDarkMode && styles.darkDate]}>
            {note.date}
          </Text>

          <View style={[styles.tagBadge, isDarkMode && styles.darkTagBadge]}>
            <Text style={[styles.tagText, isDarkMode && styles.darkTagText]}>
              {note.tag}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  darkCard: {
    backgroundColor: "#1E293B",
    borderColor: "#334155",
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  darkTitle: {
    color: "#F8FAFC",
  },

  preview: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: "#6B7280",
  },

  darkPreview: {
    color: "#CBD5E1",
  },

  footer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  date: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9CA3AF",
  },

  darkDate: {
    color: "#94A3B8",
  },

  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#EEF2FF",
  },

  darkTagBadge: {
    backgroundColor: "#312E81",
  },

  tagText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4F46E5",
  },

  darkTagText: {
    color: "#C4B5FD",
  },
});
