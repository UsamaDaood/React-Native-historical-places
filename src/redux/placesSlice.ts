import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Place {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  visited: boolean;
}

interface PlacesState {
  items: Place[];
  loading: boolean;
  error: string | null;
}

const initialState: PlacesState = {
  items: [],
  loading: false,
  error: null,
};

const placesSlice = createSlice({
  name: "places",
  initialState,
  reducers: {
    fetchPlaces(state) {
      state.loading = true;
    },
    fetchPlacesSuccess(state, action: PayloadAction<Place[]>) {
      state.items = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchPlacesError(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    toggleVisited(state, action: PayloadAction<string>) {
      state.items = state.items.map((place) =>
        place.id === action.payload
          ? { ...place, visited: !place.visited }
          : place
      );
    },
    resetVisited(state) {
      state.items = state.items.map((place) => ({ ...place, visited: false }));
    },
  },
});

export const {
  fetchPlaces,
  fetchPlacesSuccess,
  fetchPlacesError,
  toggleVisited,
  resetVisited,
} = placesSlice.actions;

export default placesSlice.reducer;
