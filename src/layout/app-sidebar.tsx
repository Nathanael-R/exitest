"use client";


import {
  BarChart3,
  Eye,
  GraduationCap,
  Handshake,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  ShieldCheck,
  Workflow
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from "@/components/ui/sidebar";
import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  {
    title: "Overview",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Observation & Transcription",
    url: "/workflows/observation-transcription",
    icon: Eye, // observation
  },
  {
    title: "Conversation Analysis",
    url: "/workflows/conversation-analysis",
    icon: MessageSquareText, // convo-related
  },
  {
    title: "CRM Integration & Qualification",
    url: "/workflows/crm-integration",
    icon: Workflow, // flows & crm
  },
  {
    title: "Sales & Objection Handling",
    url: "/workflows/sales-objections",
    icon: Handshake, // deal/sales icon
  },
  {
    title: "Strategic Decision Support",
    url: "/workflows/strategic-decision",
    icon: ShieldCheck, // security/decision
  },
  {
    title: "UX & Product Feedback",
    url: "/workflows/ux-product-feedback",
    icon: BarChart3, // feedback/data
  },
  {
    title: "Therapy & Coaching",
    url: "/workflows/therapy-and-coaching",
    icon: HeartHandshake, // therapy/support
  },
  {
    title: "Training & Learning",
    url: "/workflows/training-and-learning",
    icon: GraduationCap, // learning/training
  },
  {
    title: "Extended Truth Matrix",
    url: "/workflows/extended-truth-matrix",
    icon: Workflow, // extended truth matrix
  },
];

export function AppSidebar() {
  const location = useLocation();
  return (
    <Sidebar className="bg-[#09090b] text-white w-[18rem] overflow-y-auto pr-2 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">

      <SidebarHeader>
      <div className="inline-block border border-white border-dotted rounded-xl px-6 py-3">
        <span className="text-white text-2xl font-bold tracking-wider">
          EXIDEUS
        </span>
      </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel>Navigation</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <SidebarMenu className="text-white gap-y-2 flex flex-col">
              {navItems.map((item) => {
                const isActive =
                  item.url === "/"
                    ? location.pathname === "/"
                    : location.pathname === item.url || location.pathname.startsWith(item.url + "/");

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className={`flex items-center gap-3 py-7 rounded-md transition-colors text-white ${
                          isActive ? "bg-white/6 border border-white/10" : "hover:bg-white/90"
                        }`}
                      >
                        <item.icon className="h-4 w-4" />
                        <span className="font-bold">{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="mt-auto pt-6">
          <div className="relative w-full h-32 rounded-xl overflow-hidden border border-zinc-700 flex items-center justify-center">
            {/* Background Image */}
            <img
              src="/exilogo.png"
              alt="EXODEUS Logo"
              className="w-full h-full object-cover object-center absolute inset-0 z-0"
            />

            {/* Avatar & Email (inside image background) */}
            <div className="relative z-10 flex flex-col items-center">
              <Avatar className="w-16px h-16px border-2 border-white bg-yellow-400 shadow-md mb-2">
                <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                <AvatarFallback>EM</AvatarFallback>
              </Avatar>
              <div className="text-white font-medium text-sm">
                emmanuel.c.onyia@gmail.com
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <Button
            variant="outline"
            className="w-full mt-6 justify-start text-black font-semibold bg-white border-zinc-400 hover:bg-zinc-100 rounded-md px-4 py-3 text-base"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </Button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
