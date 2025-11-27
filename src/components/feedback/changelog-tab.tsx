import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { changelogData } from "@/data/changelog";

export function ChangelogTab() {
  return (
    <ScrollArea className="h-[400px] pr-4">
      <div className="space-y-6">
        {changelogData.map((entry, index) => (
          <div
            key={index}
            className="relative pl-6 border-l border-white/10 pb-8 last:pb-0 group"
          >
            <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-white/20 ring-4 ring-black group-hover:bg-white group-hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-500" />
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-mono text-white/50 group-hover:text-white/80 transition-colors">
                {entry.version}
              </span>
              <span className="text-xs text-white/30">• {entry.date}</span>
              <Badge
                variant="outline"
                className="ml-auto border-white/10 text-[10px] uppercase tracking-wider bg-white/5 text-white/60"
              >
                {entry.type}
              </Badge>
            </div>
            <h3 className="text-lg font-medium text-white mb-3 group-hover:text-white transition-colors group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
              {entry.title}
            </h3>
            <ul className="space-y-2">
              {entry.changes.map((change, i) => (
                <li
                  key={i}
                  className="text-sm text-white/60 flex items-start gap-3 group-hover:text-white/80 transition-colors"
                >
                  <span className="block mt-1.5 h-1 w-1 rounded-full bg-white/20 shrink-0" />
                  {change}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
