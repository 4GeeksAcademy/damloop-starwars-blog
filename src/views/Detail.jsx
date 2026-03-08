import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { ACTION_TYPES } from "../store.js";
import {
  buildFallbackImage,
  getCardHighlights,
  getDetailEntries,
  getResourceImageUrl,
  isSupportedType,
  loadDetail,
} from "../services/swapi.js";

const Detail = () => {
  const { type, uid } = useParams();
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();
  const item = isSupportedType(type) ? store.detailCache[type][String(uid)] : null;
  const detailEntries = getDetailEntries(item?.properties);
  const highlights = getCardHighlights(type, item?.properties);
  const favorited = store.favorites.some(
    (favorite) => favorite.uid === String(uid) && favorite.type === type
  );

  useEffect(() => {
    void loadDetail(dispatch, {
      type,
      uid: String(uid),
      cachedDetail: item,
    });
  }, [dispatch, item, type, uid]);

  if (!isSupportedType(type)) {
    return (
      <div className="alert alert-danger">
        Unsupported route. Go back and choose a character, planet or vehicle.
      </div>
    );
  }

  if (store.status.detail.isLoading && !item) {
    return (
      <section className="hero-panel text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 mb-0 text-light-emphasis">
          Loading details for {type} #{uid}...
        </p>
      </section>
    );
  }

  if (store.status.detail.error && !item) {
    return (
      <div className="alert alert-danger d-flex justify-content-between align-items-center flex-wrap gap-3">
        <span>{store.status.detail.error}</span>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() =>
            loadDetail(dispatch, {
              type,
              uid: String(uid),
              cachedDetail: item,
              forceReload: true,
            })
          }
        >
          Retry
        </button>
      </div>
    );
  }

  if (!item) {
    return <div className="alert alert-warning">This resource is not available.</div>;
  }

  return (
    <>
      <button
        onClick={() => navigate("/")}
        className="btn btn-outline-light mb-4"
        type="button"
      >
        Back to home
      </button>

      <section className="detail-panel">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <img
              src={getResourceImageUrl(type, uid)}
              className="img-fluid rounded-4 detail-media"
              alt={item.name}
              onError={(event) => {
                event.currentTarget.src = buildFallbackImage(item.name);
              }}
            />
          </div>

          <div className="col-lg-7">
            <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap">
              <div>
                <p className="eyebrow text-warning mb-2">{type}</p>
                <h1 className="display-6 fw-bold">{item.name}</h1>
              </div>
              <button
                type="button"
                className={`btn ${favorited ? "btn-warning" : "btn-outline-warning"}`}
                onClick={() =>
                  dispatch({
                    type: ACTION_TYPES.toggleFavorite,
                    payload: item,
                  })
                }
              >
                {favorited ? "Saved in favorites" : "Save to favorites"}
              </button>
            </div>

            <p className="lead text-light-emphasis">
              {item.description || "SWAPI does not provide a description for this resource."}
            </p>

            <div className="detail-highlights mb-4">
              {highlights.map((highlight) => (
                <div key={highlight.label} className="highlight-chip">
                  <span className="text-warning">{highlight.label}</span>
                  <strong>{highlight.value}</strong>
                </div>
              ))}
            </div>

            <div className="row g-3">
              {detailEntries.map((entry) => (
                <div key={entry.key} className="col-sm-6">
                  <div className="detail-stat">
                    <p className="detail-label mb-1">{entry.label}</p>
                    <p className="detail-value mb-0">{entry.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Detail;
