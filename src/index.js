import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { FetaureFlagsProvider } from "./contexts/FeatureFlags";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <FetaureFlagsProvider>
      <App />
    </FetaureFlagsProvider>
  </React.StrictMode>
);
