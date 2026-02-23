import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";

const Single = ({ context }) => {
  const { type, uid } = useParams();
  const { store, dispatch } = context;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const placeholderImg =
    "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/placeholder.jpg";

  const loadDetail = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
      if (!response.ok) {
        throw new Error("No se pudo cargar el detalle del elemento.");
      }

      const payload = await response.json();
      if (!payload?.result?.properties) {
        throw new Error("La respuesta de la API no tiene el formato esperado.");
      }

      setData(payload.result);
    } catch (fetchError) {
      setData(null);
      setError(fetchError.message || "Error cargando detalle.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [type, uid]);

  if (loading) return <Loader text="Cargando detalle..." />;

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={loadDetail}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">No se encontro el elemento solicitado.</div>
      </div>
    );
  }

  const isFavorite = store.favorites.some(
    (favorite) => favorite.uid === uid && favorite.type === type
  );
  const itemName = data.properties?.name || "Elemento";
  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch({ type: "REMOVE_FAVORITE", payload: { uid, type } });
      return;
    }

    dispatch({
      type: "ADD_FAVORITE",
      payload: {
        uid,
        name: itemName,
        type,
      },
    });
  };

  return (
    <div className="container mt-4 single-page">
      <div className="row">
        <div className="col-md-4 mb-3">
          <img
            src={`https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/${type}/${uid}.jpg`}
            alt={itemName}
            className="img-fluid rounded"
            onError={(event) => {
              event.currentTarget.src = placeholderImg;
            }}
          />
        </div>

        <div className="col-md-8">
          <h2 className="mb-3">{itemName}</h2>
          <p className="text-muted">{data.description}</p>

          <ul className="list-group list-group-flush mt-3">
            {Object.entries(data.properties).map(([key, value]) => (
              <li
                key={key}
                className="list-group-item d-flex justify-content-between"
              >
                <strong>{key.replace(/_/g, " ")}:</strong>
                <span>{value || "N/A"}</span>
              </li>
            ))}
          </ul>

          <button
            className={`btn mt-3 ${isFavorite ? "btn-warning" : "btn-outline-warning"}`}
            onClick={handleFavoriteToggle}
          >
            {isFavorite ? "💛 Quitar de favoritos" : "🤍 Guardar en favoritos"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Single;
