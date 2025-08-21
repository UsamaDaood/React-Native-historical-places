// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { createEpicMiddleware, combineEpics } from "redux-observable";
import placesReducer from "./placesSlice";
import { placesEpic } from "./placesEpic";

// Combine all epics
const rootEpic = combineEpics(placesEpic);

// Create epic middleware
const epicMiddleware = createEpicMiddleware();

// Configure store
export const store = configureStore({
  reducer: {
    places: placesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false, // disable thunk since we’re using epics
      serializableCheck: false, // optional: avoids warnings for non-serializable data
    }).concat(epicMiddleware),
});

// Run epics
epicMiddleware.run(rootEpic);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
