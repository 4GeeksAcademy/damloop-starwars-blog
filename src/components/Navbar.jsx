import { useContext } from "react";
import { Context } from "../store/context";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { store, dispatch } = useContext(Context);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand text-warning fw-bold">
        StarWars Blog
      </Link>

      <div className="dropdown">
        <button
          className="btn btn-warning dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
        >
          Favoritos ({store.favorites.length})
        </button>

        <ul className="dropdown-menu dropdown-menu-end">
          {store.favorites.length === 0 && (
            <li className="dropdown-item text-muted">Vacío</li>
          )}

          {store.favorites.map((fav, i) => (
            <li key={i} className="dropdown-item d-flex justify-content-between">
              {fav}
              <button
                className="btn btn-sm btn-danger"
                onClick={() =>
                  dispatch({ type: "REMOVE_FAVORITE", payload: fav })
                }
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
