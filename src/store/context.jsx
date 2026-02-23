import { createContext, useReducer, useEffect } from "react";

export const Context = createContext();

const themes = ["jedi", "sith", "mando", "imperio", "rebelde", "holograma"];
const SWAPI_ENDPOINTS = [
  { key: "people", url: "https://www.swapi.tech/api/people" },
  { key: "planets", url: "https://www.swapi.tech/api/planets" },
  { key: "vehicles", url: "https://www.swapi.tech/api/vehicles" },
];

const initialState = {
  people: [],
  planets: [],
  vehicles: [],
  favorites: [],
  theme: "jedi",
  loading: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload };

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

  const loadData = async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    dispatch({ type: "SET_ERROR", payload: null });

    try {
      const categoryData = await Promise.all(
        SWAPI_ENDPOINTS.map(async (endpoint) => {
          const response = await fetch(endpoint.url);

          if (!response.ok) {
            throw new Error(`No se pudo cargar ${endpoint.key}.`);
          }

          const payload = await response.json();
          const results = Array.isArray(payload.results) ? payload.results : [];

          return { key: endpoint.key, data: results };
        })
      );

      categoryData.forEach((category) => {
        dispatch({
          type: "SET_DATA",
          payload: category,
        });
      });
    } catch (error) {
      dispatch({
        type: "SET_ERROR",
        payload: error.message || "Error cargando datos de Star Wars.",
      });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Context.Provider value={{ store, dispatch, loadData }}>
      {children}
    </Context.Provider>
  );
};
