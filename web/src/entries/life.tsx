import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { LifePage } from "@/pages/LifePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LifePage />
  </StrictMode>
);
