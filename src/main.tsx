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

// Log Sentry configuration status (will be removed by build in production if needed)
const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
const isEnabled = import.meta.env.PROD && !!sentryDsn;

if (import.meta.env.PROD && !sentryDsn) {
  console.warn("Sentry DSN not configured - session replays will not work");
}

Sentry.init({
  dsn: sentryDsn,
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
  replaysSessionSampleRate: 1.0,
  replaysOnErrorSampleRate: 1.0,
  environment: import.meta.env.MODE,
  enabled: isEnabled,
  beforeSend(event) {
    // Log that Sentry is capturing events (helps with debugging)
    if (import.meta.env.DEV) {
      console.log("Sentry event captured:", event);
    }
    return event;
  },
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
