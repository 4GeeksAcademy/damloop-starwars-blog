import { useReducer, useEffect } from "react";

const initialState = {
  people: [],
  planets: [],
  vehicles: [],
  favorites: []
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, [action.payload.key]: action.payload.data };

    case "ADD_FAVORITE":
      if (state.favorites.includes(action.payload)) return state;
      return { ...state, favorites: [...state.favorites, action.payload] };

    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter((fav) => fav !== action.payload)
      };

    default:
      return state;
  }
};

const useGlobalReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchData = async (type) => {
    try {
      const res = await fetch(`https://www.swapi.tech/api/${type}`);
      const json = await res.json();
      dispatch({
        type: "SET_DATA",
        payload: { key: type, data: json.results }
      });
    } catch (err) {
      console.error(`Error fetching ${type}:`, err);
    }
  };

  useEffect(() => {
    fetchData("people");
    fetchData("planets");
    fetchData("vehicles");
  }, []);

  return { store: state, dispatch };
};

export default useGlobalReducer;
