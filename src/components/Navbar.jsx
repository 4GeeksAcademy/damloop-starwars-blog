import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { RESOURCE_CONFIG } from "../services/swapi.js";
import { ACTION_TYPES } from "../store.js";

const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();
  const favorites = store.favorites;

  return (
    <nav className="navbar navbar-expand-lg app-navbar sticky-top">
      <div className="container py-2">
        <Link to="/" className="navbar-brand fw-bold app-brand">
          StarWars Blog
        </Link>

        <div className="ms-auto d-flex align-items-center gap-3 flex-wrap">
          <button
            className="btn btn-sm btn-outline-light"
            onClick={() => dispatch({ type: ACTION_TYPES.nextTheme })}
            type="button"
          >
            Theme: {store.theme.toUpperCase()}
          </button>

          <div className="dropdown">
            <button
              className="btn btn-warning dropdown-toggle fw-semibold"
              type="button"
              id="favoritesDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Favorites
              <span className="badge text-bg-dark ms-2">{favorites.length}</span>
            </button>
            <ul
              className="dropdown-menu dropdown-menu-end favorites-menu shadow-lg"
              aria-labelledby="favoritesDropdown"
            >
              {favorites.length === 0 ? (
                <li>
                  <span className="dropdown-item-text text-muted">
                    Add a character, planet or vehicle to read later.
                  </span>
                </li>
              ) : (
                favorites.map((favorite) => (
                  <li key={`${favorite.type}-${favorite.uid}`}>
                    <div className="dropdown-item d-flex justify-content-between align-items-center gap-3">
                      <Link
                        to={`/${favorite.type}/${favorite.uid}`}
                        className="text-decoration-none text-dark flex-grow-1"
                      >
                        <span className="fw-semibold d-block">{favorite.name}</span>
                        <small className="text-capitalize text-muted">
                          {RESOURCE_CONFIG[favorite.type]?.label || favorite.type}
                        </small>
                      </Link>
                      <button
                        onClick={() =>
                          dispatch({
                            type: ACTION_TYPES.removeFavorite,
                            payload: {
                              uid: favorite.uid,
                              type: favorite.type,
                            },
                          })
                        }
                        className="btn btn-sm btn-outline-danger ms-2"
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
