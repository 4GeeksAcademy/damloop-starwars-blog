import { createContext, useReducer } from "react";

const initialState = {
  people: [],
  planets: [],
  vehicles: [],
  favorites: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, [action.payload.key]: action.payload.data };
    case "ADD_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.includes(action.payload)
          ? state.favorites
          : [...state.favorites, action.payload],
      };
    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter((name) => name !== action.payload),
      };
    default:
      return state;
  }
}

export const Context = createContext();

export const Provider = ({ children }) => {
  const [store, dispatch] = useReducer(reducer, initialState);
  return (
    <Context.Provider value={{ store, dispatch }}>
      {children}
    </Context.Provider>
  );
};
