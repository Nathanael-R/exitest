"use client";

// React imports (none currently needed beyond component itself)
// Removed unused Settings and Button imports
import { AutomationTrigger } from "./automation-trigger";
import { FollowUpTable } from "./follow-up-table";
// Removed unused LeadScoringBarChart import
import { PersonaRadarChart } from "./persona-radar-chart";
import { LeadScoringDashboard } from "./lead-scoring-dashboard.tsx";
import { useCrmTags, useCrmAutomation } from "@/data/hooks/useCrm";

interface CrmDetailContentProps {
  selectedSections: string[];
  conversationId?: string;
}

const LoadingIndicator = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
    {message}
  </div>
);

export default function CrmDetailsContent({
  selectedSections = [],
  conversationId,
}: CrmDetailContentProps) {
  // React Query hooks
  const sectionTagsEnabled = selectedSections.includes("3.2");
  const sectionAutomationEnabled = selectedSections.includes("3.5");

  const {
    data: crmTags,
    status: tagsStatus,
    error: tagsError,
  } = useCrmTags(conversationId, sectionTagsEnabled);
  useCrmAutomation(conversationId, sectionAutomationEnabled);

  return (
    <div className="min-h-screen text-white">
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
        {/* Lead Scoring Section */}
        {selectedSections.includes("3.1") && conversationId && (
          <div className="col-span-12">
            <div className="space-y-6">
              <LeadScoringDashboard conversationId={conversationId} />
            </div>
          </div>
        )}

        {/* Persona Mapping */}
        {selectedSections.includes("3.3") && (
          <div className="col-span-12 md:col-span-6 border border-white/20 rounded-2xl backdrop-blur-md bg-white/1 overflow-hidden">
            <div className="px-6 pb-4">
              {conversationId && (
                <PersonaRadarChart conversationId={conversationId} />
              )}
            </div>
            <div className="backdrop-blur-md bg-white/20">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
              </div>
              <div className="flex justify-center p-4">
                <h3 className="text-lg font-semibold text-white text-center">
                  Cautious Evaluator
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Follow-Up Automation Triggers */}
        {selectedSections.includes("3.4") && conversationId && (
          <div className="col-span-12 md:col-span-6 lg:col-span-6 border border-white/20 p-6 backdrop-blur-md bg-white/5 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.4 – Follow-Up Automation Triggers
            </h2>
            <FollowUpTable conversationId={conversationId} />
          </div>
        )}

        {/* CRM Tag Assignment */}
        {selectedSections.includes("3.2") && (
          <div className="col-span-12 md:col-span-4 border backdrop-blur-md bg-white/5 border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.2 – CRM Tag Assignment
            </h2>
            <p className="text-gray-400 mb-6">
              Automatically generated tags based on lead behavior and
              interactions.
            </p>
            {tagsStatus === "pending" && <LoadingIndicator />}
            {tagsStatus === "error" && (
              <ErrorMessage
                message={
                  (tagsError as Error)?.message || "Failed to load tag data"
                }
              />
            )}
            {tagsStatus === "success" && (
              <div className="space-y-4">
                {crmTags && crmTags.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {crmTags.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="backdrop-blur-md bg-white/10 px-3 py-1 rounded-full text-sm border border-blue-400/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic">No tags available</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Automation Configuration */}
        {selectedSections.includes("3.5") && conversationId && (
          <div className="col-span-12 md:col-span-8 lg:col-span-8 backdrop-blur-md bg-white/5 border border-white/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">
              3.5 – Automation Configuration
            </h2>
            <AutomationTrigger conversationId={conversationId} />
          </div>
        )}
      </div>
    </div>
  );
}
