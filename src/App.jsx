import { RouterProvider } from "react-router-dom";
import { Provider, Context } from "./store/context.jsx";
import { router } from "./routes";
import { useContext } from "react";

function AppWithContext() {
  const context = useContext(Context);
  return <RouterProvider router={router(context)} />;
}

function App() {
  return (
    <Provider>
      <AppWithContext />
    </Provider>
  );
}

export default App;
