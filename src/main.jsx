import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./index.css";
import App from "./App";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// In production the HTML is prerendered (see scripts/prerender.mjs), so hydrate it.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
