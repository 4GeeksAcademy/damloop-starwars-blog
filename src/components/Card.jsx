import { Link } from "react-router-dom";

const Card = ({ item, type, dispatch }) => {
  const imgURL = `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/${type}/${item.uid}.jpg`;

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
            to={`/single/${type}/${item.uid}`}
            className="btn btn-outline-info btn-sm"
          >
            Databank
          </Link>

          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() =>
              dispatch({
                type: "ADD_FAVORITE",
                payload: { uid: item.uid, name: item.name, type },
              })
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
