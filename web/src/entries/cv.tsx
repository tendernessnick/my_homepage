import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { CvPage } from "@/pages/CvPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CvPage />
  </StrictMode>
);
