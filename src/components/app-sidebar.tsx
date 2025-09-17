import {
  BarChart3,
  Eye,
  GalleryVerticalEnd,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LogOut,
  MessageSquareText,
  ShieldCheck,
  SquareTerminal,
  Workflow,
} from "lucide-react";
import * as React from "react";

import { NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";

const data = {
  user: {
    name: "Nathanael",
    email: "exideus@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Overview",
      url: "/admin-dashboard/workflows/overview",
      icon: SquareTerminal,
      isActive: true,
    },
    {
      title: "Observation & Transcription",
      url: "/admin-dashboard/workflows/observation-transcription",
      icon: Eye,
    },
    {
      title: "Conversation Analysis",
      url: "/admin-dashboard/workflows/conversation-analysis",
      icon: MessageSquareText,
    },
    {
      title: "CRM Integration & Qualification",
      url: "/admin-dashboard/workflows/crm-integration",
      icon: Workflow,
    },
    {
      title: "Sales & Objection Handling",
      url: "/admin-dashboard/workflows/sales-objections",
      icon: Handshake,
    },
    {
      title: "Strategic Decision Support",
      url: "/admin-dashboard/workflows/strategic-decision",
      icon: ShieldCheck,
    },
    {
      title: "UX & Product Feedback",
      url: "/admin-dashboard/workflows/ux-product-feedback",
      icon: BarChart3,
    },
    {
      title: "Therapy & Coaching",
      url: "/admin-dashboard/workflows/therapy-and-coaching",
      icon: HeartHandshake,
    },
    {
      title: "Training & Learning",
      url: "/admin-dashboard/workflows/training-and-learning",
      icon: GraduationCap,
    },
    {
      title: "Extended Truth Matrix",
      url: "/admin-dashboard/workflows/extended-truth-matrix",
      icon: Workflow,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props} className="">
      <SidebarHeader className="flex flex-row space-x-2 bg-[#09090b] text-white border">
        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
          <GalleryVerticalEnd className="size-4" />
        </div>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate text-2xl font-semibold">Exideus</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-black text-white">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="bg-black text-white border border-brand-border">
        {/* <NavUser user={data.user} /> */}
        <Button className="bg-white text-black">
          <LogOut />
          Logout
        </Button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
