import { AuthProvider } from "@/lib/auth";
import i18n, { setupI18n } from "@/lib/i18n";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { TooltipProvider } from "./components/ui/tooltip";
import "./index.css";
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  sendDefaultPii: true,
  integrations: [
    Sentry.replayIntegration({
      maskAllText: false,
      blockAllMedia: false,
      maskAllInputs: true,
    }),
    //Sentry.browserTracingIntegration(),
  ],
  //tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  // environment: import.meta.env.MODE,
  // enabled: import.meta.env.PROD,
});

setupI18n();

const queryClient = new QueryClient();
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
