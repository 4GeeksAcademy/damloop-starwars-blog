import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Provider, Context } from "./store/context.jsx";
import { router } from "./routes.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";

const Root = () => {
  return (
    <Provider>
      <Context.Consumer>
        {({ store, dispatch, loadData }) => (
          <RouterProvider router={router({ store, dispatch, loadData })} />
        )}
      </Context.Consumer>
    </Provider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
