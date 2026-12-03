import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { ExperiencePage } from "@/pages/ExperiencePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ExperiencePage />
  </StrictMode>
);
