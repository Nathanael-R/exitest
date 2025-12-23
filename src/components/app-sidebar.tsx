import { ScanEye, HelpCircle } from "lucide-react";
import * as React from "react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { NavMain } from "@/components/nav-main";
import { sidebarData } from "@/components/app-sidebar-data";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();

  const items = sidebarData.navMain.map((it) => ({
    ...it,
    title: t(it.title),
  }));

  const { start } = useWalkthrough({
    steps: [
      {
        intro:
          "Welcome! Use this sidebar to navigate between different sections of the app.",
        element: '[data-tour="sidebar-brand"]',
      },
      {
        intro: "Click on any workflow to view and manage your sessions.",
        element: '[data-tour="sidebar-nav"]',
      },
    ],
  });

  useEffect(() => {
    const hasSeenTour = localStorage.getItem("hasSeenSidebarTour");
    if (!hasSeenTour) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        start();
        localStorage.setItem("hasSeenSidebarTour", "true");
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [start]);

  return (
    <Sidebar collapsible="icon" {...props} className="">
      <SidebarHeader
        className="flex flex-row space-x-2 bg-[#09090b] text-white border"
        data-tour="sidebar-brand"
      >
        <div className="flex aspect-square items-center justify-center rounded-lg bg-sidebar-primary text-white">
          <ScanEye className="size-5" />
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate text-2xl font-semibold">
            {t("app.brand")}
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-black text-white" data-tour="sidebar-nav">
        <NavMain items={items} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
