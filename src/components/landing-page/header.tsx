import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-xl">ADRI AI</span>
      </div>
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          className="text-white"
        >
          Login
        </Button>
        <Button className="bg-blue-900/40 border border-blue-400/30 text-white hover:bg-blue-500/90 hover:scale-105 transition-transform">
          Sign Up
        </Button>
      </div>
    </header>
  );
};

export default Header;
