"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ProcessState {
  id: string
  name: string
  lamportTime: number
  vectorClock: [number, number, number]
  events: any[]
}

interface ProcessPanelProps {
  process: ProcessState
  onGenerateEvent: () => void
  onSendMessage: (toId: string) => void
  otherProcesses: ProcessState[]
}

export default function ProcessPanel({ process, onGenerateEvent, onSendMessage, otherProcesses }: ProcessPanelProps) {
  const colors = {
    p0: "border-blue-500",
    p1: "border-sky-500",
    p2: "border-purple-500",
  }

  const colorClass = colors[process.id as keyof typeof colors] || "border-gray-500"

  return (
    <Card className={`border-l-4 ${colorClass}`}>
      <CardHeader>
        <CardTitle className="text-lg">{process.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="font-mono text-sm">
            <p className="text-muted-foreground">Lamport Time</p>
            <p className="text-2xl font-bold text-primary">{process.lamportTime}</p>
          </div>
          <div className="font-mono text-sm">
            <p className="text-muted-foreground">Vector Clock</p>
            <p className="text-lg font-mono text-accent">
              [{process.vectorClock[0]}, {process.vectorClock[1]}, {process.vectorClock[2]}]
            </p>
          </div>
          <div className="font-mono text-sm">
            <p className="text-muted-foreground">Events</p>
            <p className="text-lg font-bold">{process.events.length}</p>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-border">
          <Button onClick={onGenerateEvent} className="w-full text-xs bg-transparent" variant="outline">
            Generate Local Event
          </Button>

          {otherProcesses.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Send Message To:</p>
              {otherProcesses.map((other) => (
                <Button
                  key={other.id}
                  onClick={() => onSendMessage(other.id)}
                  className="w-full text-xs"
                  variant="secondary"
                >
                  → {other.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
