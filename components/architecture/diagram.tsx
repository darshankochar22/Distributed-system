import DashboardCard from "@/components/dashboard/card"
import { ArrowRight } from "lucide-react"

const logicSteps = [
  {
    title: "1. Trigger",
    desc: "User taps control / event button inside ChronoViz dashboard.",
  },
  {
    title: "2. Simulation",
    desc: "Lamport + vector logic calculate new timestamps & causal order.",
  },
  {
    title: "3. Broadcast",
    desc: "State stores notify charts, stats, and alert centers.",
  },
  {
    title: "4. Persist",
    desc: "Mock/data layer stores snapshot & readies future sync APIs.",
  },
]

export default function ArchitectureDiagram() {
  return (
    <DashboardCard title="ChronoViz Logic Flowchart" intent="default">
      <div className="rounded-2xl border border-border bg-background/70 p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          The diagram below captures the core logic path from user input to final persistence inside ChronoViz.
        </p>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:gap-4">
          {logicSteps.map((step, index) => (
            <div key={step.title} className="relative flex-1">
              <div className="rounded-2xl border border-border/70 bg-muted/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">{step.title}</p>
                <p className="mt-3 text-sm text-foreground">{step.desc}</p>
              </div>
              {index < logicSteps.length - 1 && (
                <div className="my-3 flex justify-center md:absolute md:inset-y-0 md:-right-4 md:my-0 md:flex-col md:justify-center">
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  )
}

