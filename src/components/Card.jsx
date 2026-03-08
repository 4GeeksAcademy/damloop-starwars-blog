import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { ACTION_TYPES } from "../store.js";
import {
  buildFallbackImage,
  getCardHighlights,
  getResourceImageUrl,
} from "../services/swapi.js";

const Card = ({ item }) => {
  const { store, dispatch } = useGlobalReducer();
  const favorited = store.favorites.some(
    (favorite) => favorite.uid === item.uid && favorite.type === item.type
  );
  const highlights = getCardHighlights(item.type, item.properties);

  return (
    <article className="card resource-card border-0 shadow-sm">
      <img
        src={getResourceImageUrl(item.type, item.uid)}
        className="card-img-top card-media"
        alt={item.name}
        onError={(event) => {
          event.currentTarget.src = buildFallbackImage(item.name);
        }}
      />
      <div className="card-body">
        <p className="text-uppercase text-warning small fw-semibold mb-2">
          {item.type}
        </p>
        <h5 className="card-title">{item.name}</h5>

        {highlights.map((detail) => (
          <p key={detail.label} className="card-text mb-1 text-light-emphasis">
            <strong>{detail.label}:</strong> {detail.value}
          </p>
        ))}

        <div className="d-flex justify-content-between mt-3 gap-2">
          <Link to={`/${item.type}/${item.uid}`} className="btn btn-outline-light btn-sm">
            Learn more
          </Link>
          <button
            onClick={() =>
              dispatch({
                type: ACTION_TYPES.toggleFavorite,
                payload: item,
              })
            }
            className={`btn btn-sm ${favorited ? "btn-warning" : "btn-outline-warning"}`}
            type="button"
            aria-label={
              favorited
                ? `Remove ${item.name} from favorites`
                : `Add ${item.name} to favorites`
            }
          >
            {favorited ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
};

Card.propTypes = {
  item: PropTypes.shape({
    uid: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    properties: PropTypes.object,
  }).isRequired,
};

export default Card;
