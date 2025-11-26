import { AuthProvider } from "@/lib/auth";
import i18n, { setupI18n } from "@/lib/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { TooltipProvider } from "./components/ui/tooltip";
import "./index.css";

setupI18n();

const queryClient = new QueryClient();
// Restore scroll position if saved (e.g., after language switch reload)
try {
  const savedY = sessionStorage.getItem("__scrollY__");
  if (savedY) {
    window.scrollTo(0, Number(savedY));
    sessionStorage.removeItem("__scrollY__");
  }
} catch {
  // ignore
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="min-h-screen bg-zinc-950 text-white">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <BrowserRouter>
              <App key={i18n.language} />
            </BrowserRouter>
          </AuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </div>
  </React.StrictMode>
);
