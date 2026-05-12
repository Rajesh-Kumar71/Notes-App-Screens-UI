import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from "react-native";

import { NotesListingScreen } from "../components/NotesListingScreen";
import { NoteEditorScreen } from "../components/NoteEditorScreen";

export default function HomeScreen() {
  const systemTheme = useColorScheme();
  const { width } = useWindowDimensions();

  const [isDarkMode, setIsDarkMode] = useState(systemTheme === "dark");
  const [activeScreen, setActiveScreen] = useState<"list" | "editor">("list");

  const contentWidth = width > 700 ? 620 : "100%";

  return (
    <View style={[styles.screen, isDarkMode && styles.darkScreen]}>
      <View style={[styles.content, { width: contentWidth }]}>
        <Text style={[styles.title, isDarkMode && styles.darkTitle]}>
          Notes App Screens UI
        </Text>

        <Text style={[styles.subtitle, isDarkMode && styles.darkSubtitle]}>
          Peer Review Assignment
        </Text>

        <View style={styles.themeRow}>
          <Text style={[styles.themeText, isDarkMode && styles.darkThemeText]}>
            {isDarkMode ? "Dark Mode" : "Light Mode"}
          </Text>

          <Switch value={isDarkMode} onValueChange={setIsDarkMode} />
        </View>

        <View style={styles.screenSwitch}>
          <Pressable
            style={[
              styles.switchButton,
              activeScreen === "list" ? styles.activeSwitchButton : null,
              activeScreen === "list"
                ? isDarkMode && styles.darkActiveSwitchButton
                : null,
            ]}
            onPress={() => setActiveScreen("list")}
          >
            <Text
              style={[
                styles.switchButtonText,
                activeScreen === "list" && styles.activeSwitchButtonText,
                isDarkMode && styles.darkSwitchButtonText,
              ]}
            >
              Notes List
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.switchButton,
              activeScreen === "editor" ? styles.activeSwitchButton : null,
              activeScreen === "editor" && isDarkMode
                ? styles.darkActiveSwitchButton
                : null,
            ]}
            onPress={() => setActiveScreen("editor")}
          >
            <Text
              style={[
                styles.switchButtonText,
                activeScreen === "editor" && styles.activeSwitchButtonText,
                isDarkMode && styles.darkSwitchButtonText,
              ]}
            >
              Editor
            </Text>
          </Pressable>
        </View>
        {activeScreen === "list" && (
          <NotesListingScreen isDarkMode={isDarkMode} />
        )}
        {activeScreen === "editor" && (
          <NoteEditorScreen isDarkMode={isDarkMode} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 24,
    paddingTop: 64,
    backgroundColor: "#F8FAFC",
  },

  darkScreen: {
    backgroundColor: "#0F172A",
  },

  content: {
    flex: 1,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
  },

  darkTitle: {
    color: "#F8FAFC",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
  },

  darkSubtitle: {
    color: "#CBD5E1",
  },

  themeRow: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  themeText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },

  darkThemeText: {
    color: "#E5E7EB",
  },

  screenSwitch: {
    marginTop: 24,
    width: "100%",
    flexDirection: "row",
    padding: 4,
    borderRadius: 18,
    backgroundColor: "#E5E7EB",
  },

  switchButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  switchButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#475569",
  },

  activeSwitchButtonText: {
    color: "#4F46E5",
  },

  darkSwitchButtonText: {
    color: "#CBD5E1",
  },

  activeSwitchButton: {
    backgroundColor: "#FFFFFF",
  },

  darkActiveSwitchButton: {
    backgroundColor: "#1E293B",
  },
});
