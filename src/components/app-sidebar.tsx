import { ScanEye } from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

import { NavMain } from "@/components/nav-main";
import { sidebarData } from "@/components/app-sidebar-data";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail
} from "@/components/ui/sidebar";

// data moved to app-sidebar-data.ts for reuse and to keep fast-refresh friendly

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();

  // Map nav items to translated titles
  const items = sidebarData.navMain.map((it) => ({
    ...it,
    title: t(it.title),
  }));

  return (
    <Sidebar collapsible="icon" {...props} className="">
      <SidebarHeader className="flex flex-row space-x-2 bg-[#09090b] text-white border">
        <div className="flex aspect-square items-center justify-center rounded-lg bg-sidebar-primary text-white">
          <ScanEye className="size-5"/>
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate text-2xl font-semibold">{t("app.brand")}</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-black text-white">
        <NavMain items={items} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}