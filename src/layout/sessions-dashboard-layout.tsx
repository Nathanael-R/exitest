import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MobileWorkflowsNav from "@/components/mobile-workflows-nav";
import { useEffect } from "react";

export default function SessionsDashboardLayout() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // One-time auto reload when arriving from Student Dashboard → Workflows
  useEffect(() => {
    try {
      const path = location.pathname || window.location.pathname;
      const isStudentWorkflows = path.startsWith("/student-dashboard/workflows");
      const fromStudent = (
        location.state as { fromStudentDashboard?: boolean } | null | undefined
      )?.fromStudentDashboard === true;

      // Immediately clear the flag in history state so it doesn't persist across intra-app links
      if (fromStudent) {
        navigate(".", {
          replace: true,
          state:
            location.state && typeof location.state === "object"
              ? { ...location.state, fromStudentDashboard: false }
              : { fromStudentDashboard: false },
        });
      }

      // Only needed on mobile screens; skip on lg and up
      const isLargeScreen = typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(min-width: 1024px)").matches;
      if (isLargeScreen) {
        return;
      }

      // Use a time-scoped guard in localStorage to be robust across Android/PWA reload quirks
      const raw = localStorage.getItem("__wf_reload_guard__");
      const guard: { path: string; at: number } | null = raw ? (() => {
        try { return JSON.parse(raw) as { path: string; at: number }; } catch { return null; }
      })() : null;
      const now = Date.now();
      const windowMs = 15000; // 15s window to prevent repeat reloads

      // If we just navigated from student dashboard into workflows, reload once with guard
      if (isStudentWorkflows && fromStudent) {
        const valid = guard && guard.path === path && now - guard.at < windowMs;
        if (!valid) {
          localStorage.setItem("__wf_reload_guard__", JSON.stringify({ path, at: now }));
          // Allow storage write to flush before reload
          setTimeout(() => window.location.reload(), 0);
        }
        return;
      }

      // After the guarded reload completes on this path, clear guard so future entries can reload again
      if (isStudentWorkflows && guard && guard.path === path && now - guard.at < windowMs * 2) {
        localStorage.removeItem("__wf_reload_guard__");
      }
    } catch {
      // no-op
    }
    // run only on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <SidebarProvider>
      {/* Sidebar visible on large screens only */}
      <AppSidebar className="hidden lg:flex" />
      {/* Collapse/expand trigger only needed on large screens */}
      <SidebarTrigger className="hidden lg:inline-flex" />
      <SidebarInset>
        {/* Mobile header with drawer navigation */}
        <div className="md:hidden flex items-center justify-between p-3 bg-black border">
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold tracking-wider font-orbitron text-white">
              {t("app.brand")}
            </p>
            <img src="/test-logo.png" alt="" className="h-8" />
          </div>
          <MobileWorkflowsNav />
        </div>
        <main className="flex flex-1 bg-black/70 w-full bg-[url(/admin-dash-bg.png)] bg-cover bg-no-repeat bg-blend-overlay p-2 md:p-5 min-h-screen">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
