import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type NoteEditorScreenProps = {
  isDarkMode: boolean;
};

const headerImage = {
  uri: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
};

export function NoteEditorScreen({ isDarkMode }: NoteEditorScreenProps) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 20}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <ImageBackground
          source={headerImage}
          style={styles.header}
          imageStyle={styles.headerImage}
        >
          <View style={styles.headerOverlay}>
            <View style={styles.headerActions}>
              <Pressable style={styles.headerButton}>
                <Text style={styles.headerButtonText}>Back</Text>
              </Pressable>

              <Pressable style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save</Text>
              </Pressable>
            </View>

            <View>
              <Text style={styles.headerLabel}>Notes Workspace</Text>

              <Text style={styles.headerTitle}>Note Editor</Text>

              <Text style={styles.headerSubtitle}>
                Create or edit your note
              </Text>
            </View>
          </View>
        </ImageBackground>

        <View style={[styles.editorCard, isDarkMode && styles.darkEditorCard]}>
          <Text
            style={[styles.inputLabel, isDarkMode && styles.darkInputLabel]}
          >
            Note Title
          </Text>

          <TextInput
            style={[styles.titleInput, isDarkMode && styles.darkTitleInput]}
            placeholder="Enter note title"
            placeholderTextColor={isDarkMode ? "#94A3B8" : "#9CA3AF"}
          />

          <Text style={[styles.bodyLabel, isDarkMode && styles.darkInputLabel]}>
            Note Content
          </Text>

          <TextInput
            style={[styles.bodyInput, isDarkMode && styles.darkBodyInput]}
            placeholder="Start writing your note here..."
            placeholderTextColor={isDarkMode ? "#94A3B8" : "#9CA3AF"}
            multiline
            textAlignVertical="top"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    width: "100%",
    flex: 1,
  },

  header: {
    minHeight: 170,
    overflow: "hidden",
    borderRadius: 24,
  },

  headerImage: {
    borderRadius: 24,
  },

  headerOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
    backgroundColor: "rgba(15, 23, 42, 0.55)",
  },

  headerLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#C4B5FD",
  },

  headerTitle: {
    marginTop: 8,
    fontSize: 30,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#E0E7FF",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },

  headerButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#C4B5FD",
  },

  saveButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#312E81",
  },

  editorCard: {
    marginTop: 18,
    padding: 18,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  darkEditorCard: {
    backgroundColor: "#1E293B",
    borderColor: "#334155",
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: "#374151",
    marginBottom: 8,
  },

  darkInputLabel: {
    color: "#CBD5E1",
  },

  titleInput: {
    minHeight: 48,
    borderRadius: 16,
    paddingHorizontal: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  darkTitleInput: {
    backgroundColor: "#0F172A",
    borderColor: "#334155",
    color: "#F8FAFC",
  },
  bodyLabel: {
    marginTop: 18,
    fontSize: 13,
    fontWeight: "800",
    color: "#374151",
    marginBottom: 8,
  },

  bodyInput: {
    minHeight: 190,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 15,
    lineHeight: 22,
    color: "#111827",
  },

  darkBodyInput: {
    backgroundColor: "#0F172A",
    borderColor: "#334155",
    color: "#F8FAFC",
  },
  scrollContent: {
    paddingBottom: 40,
  },
});
