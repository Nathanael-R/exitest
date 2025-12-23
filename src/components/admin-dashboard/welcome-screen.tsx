import { Card } from "../ui/card";
import { useAuth } from "@/lib/useAuth";
import PopupUI from "./popup-ui";

export default function WelcomeScreen() {
  const { user } = useAuth();
  const name = (user?.displayName?.trim() || (user?.email ? user.email.split("@")[0] : "User"));
  return (
    <Card className="mt-5 border-white/10 backdrop-blur-xl bg-transparent flex justify-center items-center">
      <div className="max-w-4xl relative space-y-5">
        <img src="/AI-bg-clean.png" alt="Welcome" />
        <div className="space-y-2">
          <p className="text-white font-orbitron uppercase tracking-widest text-center text-xl">
            Welcome back {name}
          </p>
          <p className="text-gray-300 text-center tracking-wider font-orbitron text-xs">
            INITIALIZING SYSTEMS
          </p>
        </div>
        <img
          src="/batteries.png"
          alt="Welcome"
          className="absolute top-40 -left-50 opacity-50"
        />
        <img
          src="/batteries.png"
          alt="Welcome"
          className="absolute rotate-180 bottom-40 -right-50 opacity-50"
        />
      </div>
      <PopupUI />
    </Card>
  );
}