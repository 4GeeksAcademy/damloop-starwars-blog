import { Link } from "react-router-dom";

const Card = ({ item, type, dispatch, favorites = [] }) => {
  const imgURL = `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/${type}/${item.uid}.jpg`;
  const isFavorite = favorites.some(
    (favorite) => favorite.uid === item.uid && favorite.type === type
  );

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch({
        type: "REMOVE_FAVORITE",
        payload: { uid: item.uid, type },
      });
      return;
    }

    dispatch({
      type: "ADD_FAVORITE",
      payload: { uid: item.uid, name: item.name, type },
    });
  };

  return (
    <div className="card border-0 shadow-sm">
      <img
        src={imgURL}
        alt={item.name}
        className="card-img-top"
        onError={(e) =>
          (e.target.src =
            "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/placeholder.jpg")
        }
      />

      <div className="card-body text-center">
        <h5 className="card-title fw-semibold">{item.name}</h5>

        <div className="d-flex justify-content-center gap-2 mt-3">
          <Link
            to={`/${type}/${item.uid}`}
            className="btn btn-outline-info btn-sm"
          >
            Databank
          </Link>

          <button
            className={`btn btn-sm ${isFavorite ? "btn-warning" : "btn-outline-warning"}`}
            onClick={handleFavoriteToggle}
            aria-label={isFavorite ? `Quitar ${item.name} de favoritos` : `Agregar ${item.name} a favoritos`}
          >
            {isFavorite ? "💛" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
