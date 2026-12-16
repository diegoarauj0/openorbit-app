import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "@/app/app";

const elementRoot = document.getElementById("root");

if (elementRoot === null) throw new Error("root not found.");

createRoot(elementRoot).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
