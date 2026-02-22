import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";

const Single = ({ context }) => {
  const { type, uid } = useParams();
  const { dispatch } = context;

  const [data, setData] = useState(null);
  const [imgURL, setImgURL] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
      const json = await res.json();
      setData(json.result);
    };

    const checkImage = async () => {
      const url = `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/${type}/${uid}.jpg`;
      const res = await fetch(url);
      setImgURL(
        res.ok
          ? url
          : "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/placeholder.jpg"
      );
    };

    fetchDetails();
    checkImage();
  }, [type, uid]);

  if (!data) return <Loader />;

  return (
    <div className="container mt-4 single-page">
      <div className="row">
        <div className="col-md-4 mb-3">
          <img src={imgURL} alt={data.properties.name} className="img-fluid rounded" />
        </div>

        <div className="col-md-8">
          <h2 className="mb-3">{data.properties.name}</h2>
          <p className="text-muted">{data.description}</p>

          <ul className="list-group list-group-flush mt-3">
            {Object.entries(data.properties).map(([key, value]) => (
              <li
                key={key}
                className="list-group-item d-flex justify-content-between"
              >
                <strong>{key.replace("_", " ")}:</strong>
                <span>{value}</span>
              </li>
            ))}
          </ul>

          <button
            className="btn btn-outline-warning mt-3"
            onClick={() =>
              dispatch({
                type: "ADD_FAVORITE",
                payload: {
                  uid,
                  name: data.properties.name,
                  type,
                },
              })
            }
          >
            ❤️ Guardar en favoritos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Single;
