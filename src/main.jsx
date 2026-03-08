import React from "react";
import ReactDOM from "react-dom/client";
import { StoreProvider } from "./hooks/useGlobalReducer.jsx";
import AppShell from "./AppShell.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  </React.StrictMode>
);
