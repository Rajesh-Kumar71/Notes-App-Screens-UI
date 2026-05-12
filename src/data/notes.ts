export type Note = {
  id: string;
  title: string;
  preview: string;
  date: string;
  tag: string;
};

export const notes: Note[] = [
  {
    id: "1",
    title: "Project Review Points",
    preview: "Check UI polish, spacing, theme handling, and required React Native components.",
    date: "10 May 2026",
    tag: "Work",
  },
  {
    id: "2",
    title: "React Native Practice",
    preview: "Revise FlatList, Pressable, TextInput, Switch, and KeyboardAvoidingView.",
    date: "09 May 2026",
    tag: "Learning",
  },
  {
    id: "3",
    title: "Daily Reflection",
    preview: "Keep the design simple, readable, and comfortable for mobile users.",
    date: "08 May 2026",
    tag: "Personal",
  },
  {
    id: "4",
    title: "App Ideas",
    preview: "Build small UI projects first, then add navigation, storage, and backend later.",
    date: "07 May 2026",
    tag: "Ideas",
  },
];