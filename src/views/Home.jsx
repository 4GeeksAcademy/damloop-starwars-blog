import { useEffect, useState } from "react";
import Card from "../components/Card.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { RESOURCE_CONFIG, loadCatalog } from "../services/swapi.js";

const sections = [
  {
    type: "people",
    eyebrow: "The iconic cast",
    description: "Heroes, villains and smugglers available in the reading list.",
  },
  {
    type: "planets",
    eyebrow: "Worlds to explore",
    description: "Climate, terrain and population snapshots from the galaxy.",
  },
  {
    type: "vehicles",
    eyebrow: "Ships and speeders",
    description: "Technical specs for the most famous rides in the saga.",
  },
];

const Home = () => {
  const { store, dispatch } = useGlobalReducer();
  const { catalog, status } = store;
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const hasCatalogContent = sections.some(({ type }) => catalog[type].length > 0);

  useEffect(() => {
    void loadCatalog(dispatch, {
      hasLoaded: status.catalog.hasLoaded,
    });
  }, [dispatch, status.catalog.hasLoaded]);

  if (status.catalog.isLoading && !hasCatalogContent) {
    return (
      <section className="hero-panel text-center">
        <div
          className="spinner-border text-warning"
          role="status"
          style={{ width: "3rem", height: "3rem" }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 mb-0 text-light-emphasis">
          Loading the Star Wars catalog from SWAPI...
        </p>
      </section>
    );
  }

  return (
    <>
      <section className="hero-panel">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <p className="eyebrow text-warning mb-2">Damian Lopez</p>
            <h1 className="display-5 fw-bold mb-3">
              Star Wars reading list with global favorites, cached details and six visual themes.
            </h1>
            <p className="lead text-light-emphasis mb-0">
              Refactored to the original reducer pattern: one store, one global hook
              and SWAPI requests handled outside the reducer.
            </p>
          </div>
          <div className="col-lg-4">
            <div className="status-panel">
              <p className="mb-1 text-uppercase small text-warning fw-semibold">
                Global state snapshot
              </p>
              <p className="mb-2">
                Favorites: <strong>{store.favorites.length}</strong>
              </p>
              <p className="mb-0">
                Catalog cached: {status.catalog.hasLoaded ? "Yes" : "No"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="search-panel mb-4">
        <label htmlFor="search" className="form-label fw-semibold mb-2">
          Search the databank
        </label>
        <input
          id="search"
          type="search"
          className="form-control"
          placeholder="Luke, Tatooine, Sand Crawler..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </section>

      {status.catalog.error ? (
        <div className="alert alert-danger d-flex justify-content-between align-items-center flex-wrap gap-3">
          <span>{status.catalog.error}</span>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() =>
              loadCatalog(dispatch, {
                hasLoaded: status.catalog.hasLoaded,
                forceReload: true,
              })
            }
          >
            Try again
          </button>
        </div>
      ) : null}

      {sections.map((section) => {
        const items = catalog[section.type].filter((item) =>
          item.name.toLowerCase().includes(normalizedQuery)
        );

        return (
          <section key={section.type} className="mb-5">
            <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-3">
              <div>
                <p className="eyebrow text-warning mb-1">{section.eyebrow}</p>
                <h2 className="section-title mb-1">
                  {RESOURCE_CONFIG[section.type].label}
                </h2>
                <p className="text-light-emphasis mb-0">{section.description}</p>
              </div>
              <span className="badge rounded-pill text-bg-dark px-3 py-2">
                {items.length} visible
              </span>
            </div>

            {items.length === 0 ? (
              <div className="empty-panel">
                {normalizedQuery
                  ? `No ${RESOURCE_CONFIG[section.type].label.toLowerCase()} match "${query}".`
                  : `No ${RESOURCE_CONFIG[section.type].label.toLowerCase()} available right now.`}
              </div>
            ) : (
              <div className="resource-grid">
                {items.map((item) => (
                  <Card key={`${item.type}-${item.uid}`} item={item} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
};

export default Home;
