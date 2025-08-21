import { ofType } from "redux-observable";
import { mergeMap, map, catchError, delay } from "rxjs/operators";
import { of } from "rxjs";
import {
  fetchPlaces,
  fetchPlacesSuccess,
  fetchPlacesError,
  Place,
} from "./placesSlice";
import { AnyAction } from "@reduxjs/toolkit";

// Full mock data for historical places with images
const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Great Wall of China",
    location: "China",
    description: "An ancient series of walls and fortifications built to protect Chinese states.",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/GreatWallBadaling.JPG",
    visited: false,
  },
  {
    id: "2",
    name: "Taj Mahal",
    location: "India",
    description: "A magnificent white marble mausoleum commissioned by Mughal emperor Shah Jahan.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
    visited: false,
  },
  {
    id: "3",
    name: "Pyramids of Giza",
    location: "Egypt",
    description: "The last surviving of the Seven Wonders of the Ancient World.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Kheops-Pyramid.jpg",
    visited: false,
  },
  {
    id: "4",
    name: "Colosseum",
    location: "Rome, Italy",
    description: "An iconic symbol of Imperial Rome, once used for gladiatorial contests.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Colosseo_2020.jpg",
    visited: false,
  },
  {
    id: "5",
    name: "Machu Picchu",
    location: "Peru",
    description: "A 15th-century Inca citadel situated on a mountain ridge.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Machu_Picchu%2C_Peru.jpg",
    visited: false,
  },
  {
    id: "6",
    name: "Petra",
    location: "Jordan",
    description: "An archaeological site famous for its rock-cut architecture and water system.",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Al_Khazneh_Petra_edit_2.jpg",
    visited: false,
  },
  {
    id: "7",
    name: "Angkor Wat",
    location: "Cambodia",
    description: "The largest religious monument in the world, originally a Hindu temple.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Angkor_Wat_temple.jpg",
    visited: false,
  },
  {
    id: "8",
    name: "Eiffel Tower",
    location: "Paris, France",
    description: "A wrought-iron lattice tower and global cultural icon of France.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg",
    visited: false,
  },
  {
    id: "9",
    name: "Statue of Liberty",
    location: "New York, USA",
    description: "A colossal neoclassical sculpture symbolizing freedom and democracy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Statue_of_Liberty_7.jpg",
    visited: false,
  },
  {
    id: "10",
    name: "Stonehenge",
    location: "England, UK",
    description: "A prehistoric monument consisting of a ring of standing stones.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Stonehenge2007_07_30.jpg",
    visited: false,
  },
];

export const placesEpic = (action$: any) =>
  action$.pipe(
    ofType(fetchPlaces.type),
    mergeMap((_action: AnyAction) =>
      of(mockPlaces).pipe(
        delay(500), // simulate API delay
        map((data) => fetchPlacesSuccess(data)), // load with images and visited=false
        catchError((err) => of(fetchPlacesError(err.message)))
      )
    )
  );
