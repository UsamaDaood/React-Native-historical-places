# Historical Places - React Native App

This is a [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).  
It allows users to explore historical places, mark them as visited, view details, and get random suggestions.

## Project Structure

```plaintext
src/
  screens/
    HomeScreen.tsx
    PlaceDetailsScreen.tsx
  data/
    mockPlaces.ts
  redux/
    hooks.ts
    store.ts
    placesSlice.ts
  styles/
    colors.ts
  App.tsx
```

---

## Features

**Key features include:**

- **Search:** Search places by name.
- **Visited Status:** Mark places as visited/unvisited and see the status updated across screens.
- **Place Details:** View detailed information about a place including image, location, and description.
- **Random Suggestion:** Suggest a random place to explore.
- **State Management:** Uses Redux Toolkit for managing places and visited status.
- **Navigation:** Uses React Navigation for seamless navigation between Home and Details screens.

---

## Getting Started

> **Note:** Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/environment-setup) guide before proceeding.

### Step 1: Start Metro

Run the Metro dev server from the root of your project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```
