import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Clock, Eye, Heart } from "lucide-react";

export default function ChallengesChart() {
  return (
    <Card className="border-white/20 bg-transparent backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-white text-center font-orbitron text-lg">
          Top Challenges and Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent className="text-white/70 space-y-4">
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Clock className="text-white/50" size={20} />
          </div>
          <p>Difficulty with deadlines</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">48%</p>
            <p className="text-xs">Occurrence</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Heart className="text-white/50" size={20} />
          </div>
          <p>High stress levels</p>
          <p className="text-xs">Focus: Stress Management</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">32%</p>
            <p className="text-xs">Occurrence</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
          <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
            <Eye className="text-white/50" size={20} />
          </div>
          <p>Lack of Focus in Mid-call</p>
          <div className="ml-auto">
            <p className="text-right font-semibold">27%</p>
            <p className="text-xs">Occurrence</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
