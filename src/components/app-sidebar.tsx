import {
  Crown,
  HeartHandshake,
  MessageSquareText,
  Workflow
} from "lucide-react";
import * as React from "react";
import { useTranslation } from "react-i18next";

import { NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail
} from "@/components/ui/sidebar";

const data = {
  navMain: [
    // {
    //   title: "sidebar.overview",
    //   url: "/student-dashboard/workflows/overview",
    //   icon: SquareTerminal,
    //   isActive: true,
    // },
    // {
    //   title: "sidebar.observation_and_transcription",
    //   url: "/student-dashboard/workflows/observation-transcription",
    //   icon: Eye,
    // },
    {
      title: "sidebar.conversation_analysis",
      url: "/student-dashboard/workflows/conversation-analysis",
      icon: MessageSquareText,
    },
    // {
    //   title: "sidebar.crm_integration",
    //   url: "/student-dashboard/workflows/crm-integration",
    //   icon: Workflow,
    // },
    // {
    //   title: "sidebar.sales_objection_handling",
    //   url: "/student-dashboard/workflows/sales-objections",
    //   icon: Handshake,
    // },
    // {
    //   title: "Strategic Decision Support",
    //   url: "/student-dashboard/workflows/strategic-decision",
    //   icon: ShieldCheck,
    // },
    // {
    //   title: "UX & Product Feedback",
    //   url: "/student-dashboard/workflows/ux-product-feedback",
    //   icon: BarChart3,
    // },
    {
      title: "sidebar.therapy_and_coaching",
      url: "/student-dashboard/workflows/therapy-and-coaching",
      icon: HeartHandshake,
    },
    // {
    //   title: "sidebar.training_and_learning",
    //   url: "/student-dashboard/workflows/training-and-learning",
    //   icon: GraduationCap,
    // },
    {
      title: "sidebar.extended_truth_matrix",
      url: "/student-dashboard/workflows/extended-truth-matrix",
      icon: Workflow,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();

  // Map nav items to translated titles
  const items = data.navMain.map((it) => ({
    ...it,
    title: t(it.title),
  }));

  return (
    <Sidebar collapsible="icon" {...props} className="">
      <SidebarHeader className="flex flex-row space-x-2 bg-[#09090b] text-white border">
        <div className="flex aspect-square items-center justify-center rounded-lg bg-sidebar-primary text-white">
          <Crown className="size-5" fill="white"/>
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate text-2xl font-semibold">KASTEL - XA</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-black text-white">
        <NavMain items={items} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}