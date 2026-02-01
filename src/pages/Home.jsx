import Card from "../components/Card.jsx";

export const Home = ({ context }) => {
  const { store, dispatch } = context;

  const renderSection = (title, items, type) => (
    <>
      <h2 className="text-warning mt-4">{title}</h2>
      <div className="d-flex flex-row gap-3 overflow-x-auto py-2 px-1">
        {items.map((item) => (
          <Card
            key={item.uid}
            item={item}
            type={type}
            dispatch={dispatch}
          />
        ))}
      </div>
    </>
  );

  return (
    <>
      {renderSection("Personajes", store.people, "characters")}
      {renderSection("Planetas", store.planets, "planets")}
      {renderSection("Vehículos", store.vehicles, "vehicles")}
    </>
  );
};
