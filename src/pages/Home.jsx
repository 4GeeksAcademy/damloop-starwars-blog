import { useState } from "react";
import Card from "../components/Card.jsx";
import Loader from "../components/Loader.jsx";

const Home = ({ context }) => {
  const { store, dispatch, loadData } = context;

  const [query, setQuery] = useState("");
  const [pagePeople, setPagePeople] = useState(1);
  const [pagePlanets, setPagePlanets] = useState(1);
  const [pageVehicles, setPageVehicles] = useState(1);
  const pageSize = 8;

  const filterItems = (items) =>
    items.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );

  const paginate = (items, page) => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  };

  const renderGrid = (title, items, type, page, setPage) => {
    const filtered = filterItems(items);
    const totalPages = Math.ceil(filtered.length / pageSize) || 1;
    const pageItems = paginate(filtered, page);

    return (
      <div className="mt-5">
        <h2 className="section-title mb-3">{title}</h2>

        <div className="row g-4">
          {pageItems.length > 0 ? (
            pageItems.map((item) => (
              <div key={item.uid} className="col-6 col-md-4 col-lg-3">
                <Card
                  item={item}
                  type={type}
                  dispatch={dispatch}
                  favorites={store.favorites}
                />
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-secondary mb-0">
                No hay resultados en esta categoria.
              </div>
            </div>
          )}
        </div>

        {filtered.length > pageSize && (
          <div className="pagination-controls">
            <button
              className="btn btn-outline-warning btn-sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </button>
            <span className="align-self-center">
              Página {page} de {totalPages}
            </span>
            <button
              className="btn btn-outline-warning btn-sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    );
  };

  if (store.loading) {
    return <Loader text="Cargando personajes, planetas y vehiculos..." />;
  }

  if (store.error) {
    return (
      <div className="alert alert-danger d-flex justify-content-between align-items-center mt-4">
        <span>{store.error}</span>
        <button type="button" className="btn btn-outline-danger btn-sm" onClick={loadData}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="search-bar mt-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar en el Databank..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPagePeople(1);
            setPagePlanets(1);
            setPageVehicles(1);
          }}
        />
      </div>

      {renderGrid("Personajes", store.people, "people", pagePeople, setPagePeople)}
      {renderGrid("Planetas", store.planets, "planets", pagePlanets, setPagePlanets)}
      {renderGrid("Vehículos", store.vehicles, "vehicles", pageVehicles, setPageVehicles)}
    </>
  );
};

export default Home;
