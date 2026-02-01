import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

export const Single = ({ context }) => {
  const { theId } = useParams();
  const { dispatch } = context;
  const { state } = useLocation();

  const imgType = state?.type || "characters";
  const apiType = imgType === "characters" ? "people" : imgType;

  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [imgURL, setImgURL] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/${apiType}/${theId}`);
        const json = await res.json();
        if (!json.result || !json.result.properties) {
          setError(true);
        } else {
          setData(json.result);
        }
      } catch (err) {
        setError(true);
      }
    };

    const checkImage = async () => {
      const url = `https://starwars-visualguide.com/assets/img/${imgType}/${theId}.jpg`;
      try {
        const res = await fetch(url);
        setImgURL(res.ok ? url : "https://starwars-visualguide.com/assets/img/placeholder.jpg");
      } catch {
        setImgURL("https://starwars-visualguide.com/assets/img/placeholder.jpg");
      }
    };

    fetchDetails();
    checkImage();
  }, [theId, apiType, imgType]);

  if (error) return <p className="text-white text-center mt-5">No se pudo cargar el contenido.</p>;
  if (!data || !data.properties) return <p className="text-white text-center mt-5">Cargando...</p>;

  return (
    <div className="container mt-4 text-white">
      <div className="row">
        <div className="col-md-4">
          <img src={imgURL} alt={data.properties.name} className="img-fluid rounded" />
        </div>
        <div className="col-md-8">
          <h2>{data.properties.name}</h2>
          <p className="text-muted">{data.description || "Sin descripción disponible."}</p>
          <ul className="list-group list-group-flush">
            {Object.entries(data.properties).map(([key, value]) => (
              <li key={key} className="list-group-item bg-dark text-white d-flex justify-content-between">
                <strong>{key.replace("_", " ")}:</strong>
                <span>{value}</span>
              </li>
            ))}
          </ul>
          <button
            className="btn btn-outline-warning mt-3"
            onClick={() => dispatch({ type: "ADD_FAVORITE", payload: data.properties.name })}
          >
            ❤️ Guardar en favoritos
          </button>
        </div>
      </div>
    </div>
  );
};
