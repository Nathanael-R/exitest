import { type LucideIcon, HeartHandshake, MessageSquareText, Workflow } from "lucide-react";

export type SidebarNavItem = {
	title: string;
	url: string;
	icon?: LucideIcon;
};

export const sidebarData: { navMain: SidebarNavItem[] } = {
	navMain: [
		// {
		//   title: "sidebar.overview",
		//   url: "/student-dashboard/workflows/overview",
		//   icon: SquareTerminal,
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
