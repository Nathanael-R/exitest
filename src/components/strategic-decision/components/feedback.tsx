import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

function FeedbackMapping() {
  return (
    <Card className="border-white/20 rounded-2xl backdrop-blur-md bg-white/5">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          5.2 - Feedback Mapping on Strategic Ideas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Idea
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Timestamp
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Average Reaction
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Team Reaction
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-300">
                  Top Reaction
                </th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((_, index) => (
                <tr key={index} className="border-b border-gray-800">
                  <td className="py-4 px-4 text-sm text-white">
                    Cut Internal Ops Budget
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    00:45 - 01:17
                  </td>
                  <td className="py-4 px-4 text-sm text-white">Positive</td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    <div className="space-y-1">
                      <div>Brian - Engaged</div>
                      <div>Alex - Concerned</div>
                      <div>Kelly - Interested</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">
                    Alex - Feels Risky
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default FeedbackMapping;
