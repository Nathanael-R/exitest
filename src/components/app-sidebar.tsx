import {
  Eye,
  GalleryVerticalEnd,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LogOut,
  MessageSquareText,
  SquareTerminal,
  Workflow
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
import { useAuthStore } from "@/lib/authStore";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";

function buildNav(base: string, t: TFunction) {
  return [
    {
      title: t("admin.sidebar.overview", { defaultValue: "Overview" }),
      url: `${base}/overview`,
      icon: SquareTerminal,
      isActive: true,
    },
    {
      title: t("workflows.observationTranscription.title", { defaultValue: "Observation & Transcription" }),
      url: `${base}/observation-transcription`,
      icon: Eye,
    },
    {
      title: t("workflows.conversationAnalysis.title", { defaultValue: "Conversation Analysis" }),
      url: `${base}/conversation-analysis`,
      icon: MessageSquareText,
    },
    {
      title: t("workflows.crmIntegration.title", { defaultValue: "CRM Integration & Qualification" }),
      url: `${base}/crm-integration`,
      icon: Workflow,
    },
    {
      title: t("workflows.salesAndObjection.title", { defaultValue: "Sales & Objection Handling" }),
      url: `${base}/sales-objections`,
      icon: Handshake,
    },
    // {
    //   title: "Strategic Decision Support",
    //   url: `${base}/strategic-decision`,
    //   icon: ShieldCheck,
    // },
    // {
    //   title: "UX & Product Feedback",
    //   url: `${base}/ux-product-feedback`,
    //   icon: BarChart3,
    // },
    {
      title: t("workflows.therapyAndCoaching.title", { defaultValue: "Therapy & Coaching" }),
      url: `${base}/therapy-and-coaching`,
      icon: HeartHandshake,
    },
    {
      title: t("workflows.trainingAndLearning.title", { defaultValue: "Training & Learning" }),
      url: `${base}/training-and-learning`,
      icon: GraduationCap,
    },
    {
      title: t("admin.xtm.title", { defaultValue: "Extended Truth Matrix" }),
      url: `${base}/extended-truth-matrix`,
      icon: Workflow,
    },
  ];
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const signOut = useAuthStore((s) => s.signOut);
  const base = location.pathname.startsWith("/student-dashboard")
    ? "/student-dashboard/workflows"
    : "/admin-dashboard/workflows";
  const items = React.useMemo(() => buildNav(base, t), [base, t]);
  async function onLogout() {
    try {
      await signOut();
    } finally {
      navigate("/login", { replace: true });
    }
  }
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
        <NavMain items={items} />
      </SidebarContent>
      <SidebarFooter className="bg-black text-white border border-brand-border">
        <Button className="bg-white text-black" onClick={onLogout}>
          <LogOut /> {t("common.logout", { defaultValue: "Logout" })}
        </Button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
