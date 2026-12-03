import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { DehazePage } from "@/pages/DehazePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DehazePage />
  </StrictMode>
);
