import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Estilos globales
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css"; // si tienes estilos propios

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
