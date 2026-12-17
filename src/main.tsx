// oxlint-disable-next-line import/no-unassigned-import -- inicializa i18n (side-effect)
import "@/app/i18n";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { NotFoundError } from "@/shared/errors";
import App from "@/app/app";

const elementRoot = document.getElementById("root");

if (elementRoot === null) throw new NotFoundError("root not found.");

createRoot(elementRoot).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
