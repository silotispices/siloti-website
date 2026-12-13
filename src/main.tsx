import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SilotiPage from "./SilotiPage";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find the app root element.");
}

createRoot(rootElement).render(
  <StrictMode>
    <SilotiPage />
  </StrictMode>,
);
