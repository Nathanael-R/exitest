"use client";

import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Link } from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardPage() {
  const ObservationTranscription = [
    {
      id: "observation-transcription",
      title: "Observation & Transcription",
      subtitle: "CAPTURE AND STRUCTURE VISUAL INPUT DATA",
      workflows: [
        {
          id: "1.1",
          text: "Live transcription of body language and facial expressions",
        },
        {
          id: "1.2",
          text: "Emotion detection mapped to conversation timeline",
        },
        { id: "1.3", text: "Object recognition to enrich context" },
        { id: "1.4", text: "Visual summaries" },
        { id: "1.5", text: "Screenshot based feedback tagging" },
      ],
      imageSrc: "/one.png",
      viewLink: "/workflows/observation-transcription",
    },
  ];
  const ConversationAnalysis = [
    {
      id: "conversation-analysis",
      title: "Conversation Analysis & Summarization",
      subtitle: "POST SESSION INSIGHTS AND STRUCTURED UNDERSTANDING",
      workflows: [
        { id: "2.1", text: "Summary of spoken + observed behavior" },
        { id: "2.2", text: "Detection of emotional highlights and shifts" },
        { id: "2.3", text: "Extraction of needs, objections, ideas" },
        { id: "2.4", text: "Behavioral-based advice recommendations" },
        {
          id: "2.5",
          text: "Auto-generated protocol with visual/emotional annotations",
        },
      ],
      imageSrc: "/two.png",
      viewLink: "/workflows/conversation-analysis",
    },
  ];
  const CrmIntegration = [
    {
      id: "crm-integration",
      title: "CRM Integration & Qualification",
      subtitle: "PUSH USER DATA IN CRM FOR ACTIONABLE FOLLOW-UPS",
      workflows: [
        { id: "3.1", text: "Lead scoring based on emotions and content" },
        {
          id: "3.2",
          text: "CRM tag assignment based on gestures, tone, or keywords",
        },
        { id: "3.3", text: "Persona mapping through visual & verbal cues" },
        { id: "3.4", text: "Contact status updates based on session behavior" },
        {
          id: "3.5",
          text: "Triggers for follow-up automations based on behavior",
        },
      ],
      imageSrc: "/one.png",
      viewLink: "/workflows/crm-integration",
    },
  ];
  const SalesObjection = [
    {
      id: "sales-objection",
      title: "Sales & Objection Handling",
      subtitle: "DRIVE CONVERSION THROUGH EMOTIONAL INTELLIGENCE",
      workflows: [
        { id: "4.1", text: "Real-time detection of buying signals" },
        { id: "4.2", text: "Post-call analysis of objections" },
        { id: "4.3", text: "Personalized follow-up flows" },
        { id: "4.4", text: "Live avatar objection handling" },
      ],
      imageSrc: "/one.png",
      viewLink: "/workflows/sales-objections",
    },
  ];
  const StrategicDecision = [
    {
      id: "strategic-decision",
      title: "Strategic Decision Support",
      subtitle: "INSIGHTS TO HELP LEADERSHIP OR TEAM-BASED DECISIONS.",
      workflows: [{ id: "5.1", text: "Mood Analysis of Participants" }],
      imageSrc: "/one.png",
      viewLink: "/workflows/strategic-decision",
    },
  ];
  const UxProductFeedback = [
    {
      id: "ux-product-feedback",
      title: "UX & Product Feedback",
      subtitle: "VISUAL - EMOTIONAL CUES TO IMPROVE PRODUCT DESIGN",
      workflows: [
        { id: "1.1", text: "Body Language (used for posture insight)" },
        { id: "1.2", text: "Emotion (metrics can flag frustration or flow)" },
        {
          id: "1.3",
          text: "Object Recognition (e.g. interacting with UI elements)",
        },
        {
          id: "1.4 / 2.1",
          text: "Summarization of behavior can apply to UX feedback",
        },
        {
          id: "2.2",
          text: "Emotional Highlights (used to detect friction points)",
        },
      ],
      imageSrc: "/two.png",
      viewLink: "/workflows/ux-product-feedback",
    },
  ];
  const TherapyCoaching = [
    {
      id: "therapy-coaching",
      title: "Therapy, Coaching & Mental Processes",
      subtitle: "Emotional tracking and reflection for personal growth.",
      workflows: [
        { id: "1.2", text: "Emotion Timeline" },
        { id: "2.2", text: "Emotional Shifts" },
        { id: "2.4", text: "Behavior-Based Recommendations" },
        { id: "2.5", text: "Session Protocol (can aid in progress tracking)" },
        { id: "4.5", text: "Avatar Objection Handling" },
      ],
      imageSrc: "/one.png",
      viewLink: "/",
      // viewLink: "/workflows/therapy-and-couching",
    },
  ];

  const TrainingLearning = [
    {
      id: "training-learning",
      title: "Training & Learning Environments",
      subtitle: "FEEDBACK AND ADAPTATION FOR BETTER LEARNING OUTCOMES.",
      workflows: [
        { id: "1.1", text: "Body Language Logging" },
        { id: "1.2", text: "Tone/Emotion Detection" },
        {
          id: "2.3",
          text: "Extraction of phrases (for tone/word choice analysis)",
        },
        { id: "4.5", text: "Real-Time Avatar Adaptation" },
      ],
      imageSrc: "/two.png",
      viewLink: "/workflows/training-learning",
    },
  ];
  const allSections = [
    ...ObservationTranscription,
    ...ConversationAnalysis,
    ...CrmIntegration,
    ...SalesObjection,
    ...StrategicDecision,
    ...UxProductFeedback,
    ...TherapyCoaching,
    ...TrainingLearning,
  ];

  return (
    <div
      className="relative w-full px-5 md:px-0 lg:px-0 min-h-screen bg-cove bg-cente bg-no-repeat"
      style={{ backgroundImage: "url(/bg.png)" }}
    >
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 w-full h-full bg-black/80 z-0 pointer-events-none" />
      <div className="relative z-10">
        <header className="flex h-12 shrink-0 items-center ">
          <div className="flex w-full items-center">
            <Breadcrumb>
              <BreadcrumbList className="flex items-center space-x-2">
                <BreadcrumbItem className="flex items-center">
                  <BreadcrumbLink
                    href="/"
                    className="flex items-center hover:text-gray-300"
                  >
                    <Home className="w-4 h-4" />
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-gray-400 mx-1" />
                <BreadcrumbItem>
                  <BreadcrumbLink className="text-gray-400 hover:text-gray-300 text-sm">
                    Account
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-gray-400 mx-1" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-white text-sm">
                    Overview
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <SidebarTrigger className="ml-auto" />
          </div>
        </header>

        {/* <hr className="border-t border-white" /> */}

        <main className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="max-w-7xl mx-auto w-full space-y-8">
            <h1 className="text-xl font-bold text-white">Overview</h1>

            {allSections.map((section, index) => (
              <div
                key={section.id}
                className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${
                  index % 2 === 1 ? "md:grid-flow-col-dense" : "py-8 md:py-12"
                }`}
              >
                <div
                  className={`relative rounded-xl overflow-hidden ${
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  {" "}
                  {/* Conditional order for image */}
                  <motion.img
                    src={section.imageSrc || "/placeholder.svg"}
                    alt={section.title}
                    width={600} // Increased width for better display
                    height={400} // Increased height for better display
                    className="w-full h-full object-cover rounded-xl shadow-lg"
                    // style={{
                    //   boxShadow: "0 0 20px rgba(212, 175, 55, 0.5), 0 0 40px rgba(212, 175, 55, 0.2)",
                    //   filter: "drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))",
                    // }}
                    initial={{ scale: 1 }}
                    animate={{
                      scale: [1, 1.01, 1], // Subtle scale bounce
                      y: [0, -2, 0], // Subtle vertical bounce
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.05 }}
                  />
                </div>
                <div
                  className={`space-y-5 pb-6 sm:pb-8 ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight tracking-[-0.02em] text-[#D4AF37]">
                    {section.title}
                  </h2>

                  <p className="text-sm font-bold text-white/70 uppercase tracking-wider">
                    {section.subtitle}
                  </p>
                  <ul className="space-y-2 text-white/90 text-sm leading-relaxed">
                    {section.workflows.map((workflow) => (
                      <li key={workflow.id} className="flex">
                        <span className="font-bold text-white/90 mr-2">
                          {workflow.id}
                        </span>
                        <span>{workflow.text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Link to={section.viewLink}>
                      <Button
                        variant="outline"
                        className="w-[84px] h-[38px] bg-white border-gray-300 text-gray-700 font-bold hover:bg-gray-100 hover:border-gray-400 px-4 py-3 text-sm  transition-colors duration-200 flex items-center justify-center rounded-[6px]"
                      >
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
