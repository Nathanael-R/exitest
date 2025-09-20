import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { FuturisticProgressBar } from "./components/progress-bar";
import { useAuth } from "@/lib/useAuth";

function WelcomeHeader({progressPercentage}: {progressPercentage: number}) {
  const { user } = useAuth();
  const name = (user?.displayName?.trim() || (user?.email ? user.email.split("@")[0] : "User")).toUpperCase();
  return (
    <Card className="mt-5 border-white/10 backdrop-blur-xl bg-transparent">
      <CardHeader className="flex flex-col items-center">
        <CardTitle className="font-zendot text-2xl tracking-[0.2em] text-white mb-2">
          WELCOME {name}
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
