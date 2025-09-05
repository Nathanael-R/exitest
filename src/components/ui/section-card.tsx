
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WorkflowItem {
  id: string
  text: string
}

interface SectionCardProps {
  title: string
  subtitle: string
  workflows: WorkflowItem[]
  imageQuery: string
  imageOnLeft: boolean
}

export default function SectionCard({ title, subtitle, workflows, imageQuery, imageOnLeft }: SectionCardProps) {
  return (
    <div
      className={cn(
        "grid gap-8 items-center py-12 md:py-16 lg:py-20",
        imageOnLeft ? "md:grid-cols-[1fr_2fr]" : "md:grid-cols-[2fr_1fr]",
      )}
    >
      <div
        className={cn("relative rounded-xl overflow-hidden", imageOnLeft ? "order-1 md:order-1" : "order-1 md:order-2")}
      >
        <img
          src={`/placeholder.svg?height=300&width=400&query=${encodeURIComponent(imageQuery)}`}
          width={400}
          height={300}
          alt={title}
          className="w-full h-auto object-cover rounded-xl shadow-lg"
          style={{
            boxShadow: "0 0 20px rgba(212, 175, 55, 0.5), 0 0 40px rgba(212, 175, 55, 0.2)",
            filter: "drop-shadow(0 0 10px rgba(212, 175, 55, 0.3))",
          }}
        />
      </div>
      <div className={cn("space-y-4", imageOnLeft ? "order-2 md:order-2" : "order-2 md:order-1")}>
        <h2 className="text-4xl font-bold text-exideus-gold">{title}</h2>
        <p className="text-zinc-400 text-sm uppercase tracking-wider">{subtitle}</p>
        <ul className="list-disc list-inside text-zinc-300 space-y-2 pl-4">
          {workflows.map((workflow) => (
            <li key={workflow.id}>
              <span className="font-semibold text-zinc-200">Workflow {workflow.id}:</span> {workflow.text}
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          className="mt-4 border-exideus-gold text-exideus-gold hover:bg-exideus-gold hover:text-zinc-950 bg-transparent"
        >
          View
        </Button>
      </div>
    </div>
  )
}
