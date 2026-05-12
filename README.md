# Notes App Screens UI

A clean and responsive Notes App UI built with React Native and Expo for the Mobile Development Cohort peer review assignment.

This project focuses on UI screen design, React Native core components, responsive layout, dark/light theme handling, and clean styling practices.

## Screens Included

![Notes List Light](./screenshots/notes_list_light.png)
![Notes List Dark](./screenshots/notes_list_dark.png)
![Editor Light](./screenshots/editor_light.png)
![Editor Dark](./screenshots/editor_dark.png)

### 1. Notes Listing Screen

The Notes Listing Screen displays sample notes in a clean scrollable list.

Features included:

- Notes displayed using `FlatList`
- Search/filter input using `TextInput`
- Note cards wrapped inside `Pressable`
- Note title, short preview, date, and tag
- Dark/light mode toggle using `Switch`
- Clean spacing, readable typography, and card-based layout

### 2. Note Editor Screen

The Note Editor Screen is designed for creating or editing a note.

Features included:

- Note title input using `TextInput`
- Multiline note body input using `TextInput`
- `KeyboardAvoidingView` to prevent keyboard overlap
- Header section using `ImageBackground`
- Back button using `Pressable`
- Save button using `Pressable`
- Comfortable layout for long-form note writing

## Components Used

This project uses the following React Native core components:

- `View`
- `Text`
- `TextInput`
- `FlatList`
- `Pressable`
- `Switch`
- `KeyboardAvoidingView`
- `ImageBackground`
- `Platform`
- `ScrollView`

## Hooks Used

The following React and React Native hooks are used:

- `useState`
- `useMemo`
- `useColorScheme`
- `useWindowDimensions`

## Styling

All styling is written using:

- `StyleSheet.create()`
- `StyleSheet.flatten()`

The UI supports both light and dark themes and adapts to different screen sizes using `useWindowDimensions()`.

## UI Enhancements

Additional UI improvements added:

- Manual dark/light mode toggle
- Search filtering for sample notes
- Empty state for search results
- Responsive content width for larger screens
- Clean card layout with tags and dates
- Image-based editor header
- Polished mobile-first spacing and typography

## Tech Stack

- React Native
- Expo
- TypeScript

## How to Run

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Run on mobile:

```txt
Scan the QR code using Expo Go.
```

Run on web:

```bash
npx expo start --web
```

## Project Type

This is a UI-only assignment project.
