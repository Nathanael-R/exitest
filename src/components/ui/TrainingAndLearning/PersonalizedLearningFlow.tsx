"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMemo } from "react";

import { useLearningFlow } from "@/data/hooks/useTraining";
// types via fetcher

export function PersonalizedLearningFlow({ conversationId }: { conversationId: string }) {
  const { data, isLoading, isError, error } = useLearningFlow(conversationId);
  
  const rows = useMemo(() => data ?? [], [data]);

  const formatAction = (action: string) => {
    return action
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (isLoading) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="flex items-center justify-center h-32">
          <div className="animate-pulse text-gray-400">Loading learning flow data...</div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-red-500/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-red-400">
          Error loading learning flow data: {String((error as Error)?.message || error)}
        </CardContent>
      </Card>
    );
  }

  if (!rows.length) {
    return (
      <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl p-6 mb-6">
        <CardContent className="text-gray-400">
          No learning flow data available for this session.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl overflow-hidden mb-6">
      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
        <CardTitle className="text-white text-lg sm:text-xl">8.4 – Personalized Learning Flow Based on Mood</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[10%] text-xs uppercase tracking-wider">Time</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[30%] text-xs uppercase tracking-wider">Emotional Cues</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[15%] text-xs uppercase tracking-wider">Response</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium w-[45%] text-xs uppercase tracking-wider">Context Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((item, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-gray-300 text-sm align-top">
                      {item.timestamp ? new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.triggeredBy.map((indicator, i) => (
                          <span 
                            key={i} 
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/90 border border-white/10"
                          >
                            {indicator}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300">
                        {formatAction(item.action)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-300 text-sm leading-relaxed">
                      {item.contextNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {rows.map((item, index) => (
            <div key={index} className="bg-white/5 rounded-lg border border-white/10 p-4 hover:bg-white/10 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <span className="text-gray-400 text-xs font-medium">
                  {item.timestamp ? new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300">
                  {formatAction(item.action)}
                </span>
              </div>
              
              <div className="mb-3">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {item.triggeredBy.map((indicator, i) => (
                    <span 
                      key={i} 
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/90 border border-white/10"
                    >
                      {indicator}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="text-sm text-gray-300 leading-relaxed bg-white/5 p-3 rounded-lg">
                {item.contextNote}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
