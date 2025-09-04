import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { ExamplesProvider } from "./contexts/ExamplesContext";
import { NavDirectionProvider } from "./contexts/NavDirectionContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <HashRouter>
    {/* <StrictMode> */}
    <NavDirectionProvider>
      <ExamplesProvider>
        <App />
      </ExamplesProvider>
    </NavDirectionProvider>
    {/* </StrictMode> */}
  </HashRouter>
);
