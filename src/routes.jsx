import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import { Layout } from "./pages/Layout.jsx";
import { Home } from "./pages/Home.jsx";
import { Single } from "./pages/Single.jsx";

export const router = (context) =>
  createBrowserRouter(
    createRoutesFromElements(
      <Route
        path="/"
        element={<Layout context={context} />}
        errorElement={
          <h1 className="text-white text-center mt-5">Not found!</h1>
        }
      >
        {" "}
        <Route index element={<Home context={context} />} />{" "}
        <Route
          path="single/:theId"
          element={<Single context={context} />}
        />{" "}
      </Route>,
    ),
    {
      basename: "/",
    },
  );
