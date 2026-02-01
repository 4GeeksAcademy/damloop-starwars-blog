const FavoritesDropdown = ({ store, dispatch }) => {
  return (
    <div className="dropdown">
      <button
        className="btn btn-warning dropdown-toggle"
        data-bs-toggle="dropdown"
      >
        Favoritos ({store.favorites.length})
      </button>

      <ul className="dropdown-menu dropdown-menu-end">
        {store.favorites.length === 0 && (
          <li className="dropdown-item text-muted">Vacío</li>
        )}

        {store.favorites.map((fav, index) => (
          <li
            key={index}
            className="dropdown-item d-flex justify-content-between align-items-center"
          >
            {fav}
            <button
              className="btn btn-sm btn-danger"
              onClick={() =>
                dispatch({ type: "REMOVE_FAVORITE", payload: fav })
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FavoritesDropdown;
