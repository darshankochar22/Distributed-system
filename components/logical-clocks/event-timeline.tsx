"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Event {
  id: string
  processId: string
  lamportTime: number
  vectorClock: [number, number, number]
  timestamp: number
  type: "local" | "send" | "receive"
}

interface EventTimelineProps {
  events: Event[]
}

const processColors: Record<string, string> = {
  p0: "bg-blue-500",
  p1: "bg-sky-500",
  p2: "bg-purple-500",
}

const eventTypeLabels: Record<string, string> = {
  local: "Local",
  send: "Send",
  receive: "Receive",
}

export default function EventTimeline({ events }: EventTimelineProps) {
  const sortedEvents = [...events].sort((a, b) => a.lamportTime - b.lamportTime)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Event Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {sortedEvents.length === 0 ? (
            <p className="text-sm text-muted-foreground">No events yet. Click buttons to generate events.</p>
          ) : (
            sortedEvents.map((event, idx) => (
              <div key={event.id} className="flex items-start gap-3 p-2 rounded border border-border text-xs">
                <div className={`${processColors[event.processId]} w-2 h-2 rounded-full mt-1 shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex gap-2 flex-wrap">
                    <span className="font-mono font-bold">L:{event.lamportTime}</span>
                    <span className="text-muted-foreground">
                      V:[{event.vectorClock[0]},{event.vectorClock[1]},{event.vectorClock[2]}]
                    </span>
                    <span className="text-muted-foreground">{eventTypeLabels[event.type]}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
