import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { Layout } from "./pages/Layout.jsx";
import Home from "./pages/Home.jsx";
import Single from "./pages/Single.jsx";

export const router = (context) =>
  createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout context={context} />}>
        <Route index element={<Home context={context} />} />
        <Route path="single/:type/:uid" element={<Single context={context} />} />
      </Route>
    )
  );
  