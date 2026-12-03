import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { DataCasePage } from "@/pages/DataCasePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DataCasePage />
  </StrictMode>
);
