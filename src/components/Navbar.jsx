import { useContext } from "react";
import { Context } from "../store/context";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { store, dispatch } = useContext(Context);

  return (
    <nav className="navbar px-3">
      <Link to="/" className="navbar-brand fw-bold">
        StarWars Blog
      </Link>

      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-sm btn-outline-info"
          onClick={() => dispatch({ type: "NEXT_THEME" })}
        >
          Tema: {store.theme.toUpperCase()}
        </button>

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

            {store.favorites.map((fav) => (
              <li
                key={`${fav.type}-${fav.uid}`}
                className="dropdown-item d-flex justify-content-between align-items-center"
              >
                <Link
                  to={`/${fav.type}/${fav.uid}`}
                  className="text-decoration-none"
                >
                  {fav.name}
                </Link>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() =>
                    dispatch({ type: "REMOVE_FAVORITE", payload: { uid: fav.uid, type: fav.type } })
                  }
                  aria-label={`Quitar ${fav.name} de favoritos`}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
