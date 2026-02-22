import { createContext, useReducer, useEffect } from "react";

export const Context = createContext();

const themes = ["jedi", "sith", "mando", "imperio", "rebelde", "holograma"];

const initialState = {
  people: [],
  planets: [],
  vehicles: [],
  favorites: [],
  theme: "jedi",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, [action.payload.key]: action.payload.data };

    case "ADD_FAVORITE":
      const exists = state.favorites.some(
        (fav) =>
          fav.uid === action.payload.uid &&
          fav.type === action.payload.type
      );
      return exists
        ? state
        : { ...state, favorites: [...state.favorites, action.payload] };

    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter(
          (fav) =>
            !(fav.uid === action.payload.uid && fav.type === action.payload.type)
        ),
      };

    case "NEXT_THEME":
      const index = themes.indexOf(state.theme);
      const next = (index + 1) % themes.length;
      return { ...state, theme: themes[next] };

    default:
      return state;
  }
}

export const Provider = ({ children }) => {
  const [store, dispatch] = useReducer(reducer, initialState);

  // ⭐ CARGA AUTOMÁTICA DE DATOS
  useEffect(() => {
    const loadData = async () => {
      const endpoints = [
        { key: "people", url: "https://www.swapi.tech/api/people" },
        { key: "planets", url: "https://www.swapi.tech/api/planets" },
        { key: "vehicles", url: "https://www.swapi.tech/api/vehicles" },
      ];

      for (const ep of endpoints) {
        const res = await fetch(ep.url);
        const json = await res.json();
        dispatch({
          type: "SET_DATA",
          payload: { key: ep.key, data: json.results },
        });
      }
    };

    loadData();
  }, []);

  return (
    <Context.Provider value={{ store, dispatch }}>
      {children}
    </Context.Provider>
  );
};
