import { Link } from "react-router-dom";

const Card = ({ item, type, dispatch }) => {
  const imgType = type === "characters" ? "characters" : type;
  const imgURL = `https://starwars-visualguide.com/assets/img/${imgType}/${item.uid}.jpg`;

  return (
    <div className="card bg-dark text-white" style={{ minWidth: "250px" }}>
      <img
        src={imgURL}
        alt={item.name}
        className="card-img-top"
        onError={(e) =>
          (e.target.src =
            "https://starwars-visualguide.com/assets/img/placeholder.jpg")
        }
      />
      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        {type === "characters" && (
          <>
            <p className="card-text">Género: {item.gender}</p>
            <p className="card-text">Pelo: {item.hair_color}</p>
            <p className="card-text">Ojos: {item.eye_color}</p>
          </>
        )}
        <div className="d-flex justify-content-between">
          <Link
            to={`/single/${item.uid}`}
            state={{ type }}
            className="btn btn-outline-info btn-sm"
          >
            Learn more!
          </Link>

          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() =>
              dispatch({ type: "ADD_FAVORITE", payload: item.name })
            }
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
