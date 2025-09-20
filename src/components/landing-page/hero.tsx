import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="flex items-center justify-center px-6 pt-20">
      <div className="max-w-7xl mx-auto text-center">
        <div className="relative z-20">
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-2 bg-blue-900/20 border border-blue-900 text-blue-300 rounded-full"
          >
            <Sparkles size={17} />
            <span className="ml-2">Now: Extended Truth Matrix</span>
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Meet Extended-Adri Avatar
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed z-10">
            An AI-powered avatar of Adri that coaches you in marketing, sales,
            and performance with extensive insights that make learning feel
            alive.
          </p>
        </div>

        <div className="size-full">
          <div className="absolute left-0 right-0 top-30 pointer-events-none">
            <img
              src="/image.png"
              alt="Adri AI Avatar Interface"
              className="w-full object-cover rounded-xl shadow-xl"
            />
          </div>
          <div className="relative mt-56">
            <img
              src="/hero.png"
              alt="Adri AI Avatar Interface"
              className="w-full object-cover rounded-xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
