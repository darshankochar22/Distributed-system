"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProcessState {
  id: string
  name: string
  lamportTime: number
  vectorClock: [number, number, number]
  events: any[]
}

interface ClockComparisonProps {
  processes: ProcessState[]
}

const processColors = {
  p0: "border-blue-500",
  p1: "border-sky-500",
  p2: "border-purple-500",
}

export default function ClockComparison({ processes }: ClockComparisonProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Clock States</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {processes.map((process) => (
            <div
              key={process.id}
              className={`border-l-4 ${processColors[process.id as keyof typeof processColors]} p-3 bg-muted/30 rounded`}
            >
              <p className="font-mono text-sm font-bold mb-2">{process.name}</p>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <p className="text-muted-foreground">Lamport</p>
                  <p className="text-lg font-bold">{process.lamportTime}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Vector</p>
                  <p className="text-sm">
                    [{process.vectorClock[0]},{process.vectorClock[1]},{process.vectorClock[2]}]
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-3 border-t border-border mt-3">
            <p className="text-xs text-muted-foreground mb-2 font-mono">KEY CONCEPTS:</p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>
                • <span className="font-mono">Lamport</span>: Total ordering of all events
              </li>
              <li>
                • <span className="font-mono">Vector</span>: Causal relationships between events
              </li>
              <li>• Send/Receive maintains message causal ordering</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
