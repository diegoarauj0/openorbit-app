import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "@/app/app";
import { appBootstrap } from "./app/bootstrap/app.bootstrap";

const elementRoot = document.getElementById("root");

if (elementRoot === null) throw new Error("root not found.");

appBootstrap()

createRoot(elementRoot).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
