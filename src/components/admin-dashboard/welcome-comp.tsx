import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { FuturisticProgressBar } from "./components/progress-bar";

function WelcomeHeader({progressPercentage}: {progressPercentage: number}) {
  return (
    <Card className="mt-5 border-white/10 bg-white/5">
      <CardHeader className="flex flex-col items-center">
        <CardTitle className="text-2xl tracking-[0.2em] text-white mb-2">
          WELCOME ADRI
        </CardTitle>
        <CardDescription className="text-white/70">
          Academy Health Index: {progressPercentage}%
        </CardDescription>
      </CardHeader>
      <CardContent className="max-w-5xl mx-auto">
        <div className="flex items-center gap-1 w-full">
          <div className="h-7 w-2 bg-white shrink-0" />
          <FuturisticProgressBar
            progress={progressPercentage}
            className="w-full"
          />
          <div className="h-7 w-2 bg-white shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}

export default WelcomeHeader;
