import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { EnPage } from "@/pages/EnPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EnPage />
  </StrictMode>
);
