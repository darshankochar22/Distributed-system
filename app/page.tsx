"use client"

import { useState } from "react"
import DashboardPageLayout from "@/components/dashboard/layout"
import DashboardCard from "@/components/dashboard/card"
import DashboardStat from "@/components/dashboard/stat"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import BracketsIcon from "@/components/icons/brackets"

interface Event {
  id: string
  processId: string
  lamportTime: number
  vectorClock: [number, number, number]
  timestamp: number
  type: "local" | "send" | "receive"
}

interface ProcessState {
  id: string
  name: string
  color: string
  lamportTime: number
  vectorClock: [number, number, number]
  events: Event[]
}

export default function LogicalClocksDashboard() {
  const [processes, setProcesses] = useState<ProcessState[]>([
    { id: "p0", name: "Process A", color: "var(--chart-1)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
    { id: "p1", name: "Process B", color: "var(--chart-2)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
    { id: "p2", name: "Process C", color: "var(--chart-3)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
  ])

  const [allEvents, setAllEvents] = useState<Event[]>([])

  const handleGenerateEvent = (processId: string) => {
    setProcesses((prevProcesses) => {
      const newProcesses = prevProcesses.map((p) => {
        if (p.id === processId) {
          const newLamportTime = Math.max(...prevProcesses.map((proc) => proc.lamportTime)) + 1
          const vectorClockIndex = prevProcesses.findIndex((proc) => proc.id === processId)
          const newVectorClock: [number, number, number] = [
            vectorClockIndex === 0 ? p.vectorClock[0] + 1 : p.vectorClock[0],
            vectorClockIndex === 1 ? p.vectorClock[1] + 1 : p.vectorClock[1],
            vectorClockIndex === 2 ? p.vectorClock[2] + 1 : p.vectorClock[2],
          ]

          const event: Event = {
            id: `${processId}-${p.events.length}`,
            processId,
            lamportTime: newLamportTime,
            vectorClock: newVectorClock,
            timestamp: Date.now(),
            type: "local",
          }

          return {
            ...p,
            lamportTime: newLamportTime,
            vectorClock: newVectorClock,
            events: [...p.events, event],
          }
        }
        return p
      })

      const newEvents = newProcesses.flatMap((p) => p.events)
      setAllEvents(newEvents)
      return newProcesses
    })
  }

  const handleSendMessage = (fromProcessId: string, toProcessId: string) => {
    setProcesses((prevProcesses) => {
      let maxLamportTime = Math.max(...prevProcesses.map((p) => p.lamportTime))
      maxLamportTime += 1

      const newProcesses = prevProcesses.map((p, idx) => {
        if (p.id === fromProcessId) {
          const newVectorClock: [number, number, number] = [...p.vectorClock] as [number, number, number]
          newVectorClock[idx]++

          const sendEvent: Event = {
            id: `${fromProcessId}-send-${p.events.length}`,
            processId: fromProcessId,
            lamportTime: maxLamportTime,
            vectorClock: newVectorClock,
            timestamp: Date.now(),
            type: "send",
          }

          return {
            ...p,
            lamportTime: maxLamportTime,
            vectorClock: newVectorClock,
            events: [...p.events, sendEvent],
          }
        } else if (p.id === toProcessId) {
          const sendEvent = prevProcesses.find((sender) => sender.id === fromProcessId)?.events.at(-1)
          const maxVectorClock: [number, number, number] = [
            Math.max(p.vectorClock[0], sendEvent?.vectorClock[0] || 0),
            Math.max(p.vectorClock[1], sendEvent?.vectorClock[1] || 0),
            Math.max(p.vectorClock[2], sendEvent?.vectorClock[2] || 0),
          ]
          maxVectorClock[idx]++

          const receiveEvent: Event = {
            id: `${toProcessId}-recv-${p.events.length}`,
            processId: toProcessId,
            lamportTime: maxLamportTime,
            vectorClock: maxVectorClock,
            timestamp: Date.now(),
            type: "receive",
          }

          return {
            ...p,
            lamportTime: maxLamportTime,
            vectorClock: maxVectorClock,
            events: [...p.events, receiveEvent],
          }
        }
        return p
      })

      const newEvents = newProcesses.flatMap((p) => p.events)
      setAllEvents(newEvents)
      return newProcesses
    })
  }

  const handleReset = () => {
    setProcesses([
      { id: "p0", name: "Process A", color: "var(--chart-1)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
      { id: "p1", name: "Process B", color: "var(--chart-2)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
      { id: "p2", name: "Process C", color: "var(--chart-3)", lamportTime: 0, vectorClock: [0, 0, 0], events: [] },
    ])
    setAllEvents([])
  }

  const lamportChartData = allEvents.map((event, index) => ({
    index,
    lamportTime: event.lamportTime,
    process: event.processId,
    type: event.type,
  }))

  const vectorChartData = processes.map((p) => ({
    process: p.name,
    componentA: p.vectorClock[0],
    componentB: p.vectorClock[1],
    componentC: p.vectorClock[2],
  }))

  const lamportPerProcessData = processes.map((p) => ({
    process: p.name,
    lamportTime: p.lamportTime,
  }))

  return (
    <DashboardPageLayout
      header={{
        title: "ChronoViz Control Room",
        description: "Lamport & vector clock visualization for distributed timelines",
        icon: BracketsIcon,
      }}
    >
      <DashboardCard title="Clock Control Console" intent="default" className="mb-6">
        <div className="grid grid-cols-3 gap-6">
          {processes.map((process) => (
            <div key={process.id} className="space-y-4 p-4 bg-accent rounded-lg border border-border">
              <div className="text-center">
                <h3 className="text-lg font-bold text-foreground">{process.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">Process ID: {process.id}</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => handleGenerateEvent(process.id)}
                  className="w-full px-4 py-2 bg-chart-1 text-foreground rounded font-mono text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Generate Event
                </button>

                {processes
                  .filter((p) => p.id !== process.id)
                  .map((other) => (
                    <button
                      key={other.id}
                      onClick={() => handleSendMessage(process.id, other.id)}
                      className="w-full px-3 py-2 bg-chart-2 text-foreground rounded font-mono text-xs font-bold hover:opacity-90 transition-opacity"
                    >
                      Send to {other.name.split(" ")[1]}
                    </button>
                  ))}
              </div>

              <div className="text-xs space-y-2 font-mono bg-background p-3 rounded border border-border">
                <p>
                  <span className="text-muted-foreground">Events:</span>{" "}
                  <span className="text-foreground font-bold">{process.events.length}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="space-y-6">
          <DashboardCard title="Lamport Clock Status" intent="default">
            <div className="grid grid-cols-3 gap-4">
              {processes.map((process) => (
                <DashboardStat
                  key={process.id}
                  label={process.name}
                  value={String(process.lamportTime)}
                  description={`${process.events.length} events`}
                  icon={BracketsIcon}
                  intent="neutral"
                />
              ))}
            </div>
          </DashboardCard>

          {lamportChartData.length > 0 && (
            <DashboardCard title="Lamport Timeline" intent="default">
              <div className="bg-accent rounded-lg p-4">
                <ChartContainer
                  config={{
                    lamportTime: {
                      label: "Lamport Time",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-64 w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={lamportChartData}>
                      <defs>
                        <linearGradient id="colorLamport" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="8 8" stroke="var(--muted-foreground)" opacity={0.2} />
                      <XAxis dataKey="index" stroke="var(--muted-foreground)" fontSize={12} />
                      <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="lamportTime"
                        stroke="var(--chart-1)"
                        fillOpacity={1}
                        fill="url(#colorLamport)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </DashboardCard>
          )}

          {lamportPerProcessData.some((p) => p.lamportTime > 0) && (
            <DashboardCard title="Lamport Time Per Process" intent="default">
              <div className="bg-accent rounded-lg p-4">
                <ChartContainer
                  config={{
                    lamportTime: { label: "Lamport Time", color: "var(--chart-1)" },
                  }}
                  className="h-64 w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={lamportPerProcessData}>
                      <CartesianGrid strokeDasharray="8 8" stroke="var(--muted-foreground)" opacity={0.2} />
                      <XAxis dataKey="process" stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="lamportTime" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </DashboardCard>
          )}
        </div>

        <div className="space-y-6">
          <DashboardCard title="Vector Clock Status" intent="default">
            <div className="space-y-3">
              {processes.map((process) => (
                <div key={process.id} className="p-3 bg-accent rounded border border-border">
                  <p className="text-sm font-bold text-foreground mb-2">{process.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    <span className="text-foreground">[{process.vectorClock.join(", ")}]</span>
                  </p>
                </div>
              ))}
            </div>
          </DashboardCard>

          {vectorChartData.some((p) => p.componentA > 0 || p.componentB > 0 || p.componentC > 0) && (
            <DashboardCard title="Vector Clock Components" intent="default">
              <div className="bg-accent rounded-lg p-4">
                <ChartContainer
                  config={{
                    componentA: { label: "A", color: "var(--chart-1)" },
                    componentB: { label: "B", color: "var(--chart-2)" },
                    componentC: { label: "C", color: "var(--chart-3)" },
                  }}
                  className="h-64 w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={vectorChartData}>
                      <CartesianGrid strokeDasharray="8 8" stroke="var(--muted-foreground)" opacity={0.2} />
                      <XAxis dataKey="process" stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="componentA" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="componentB" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="componentC" fill="var(--chart-3)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </DashboardCard>
          )}

          {lamportChartData.length > 0 && (
            <DashboardCard title="Vector Clock Evolution" intent="default">
              <div className="bg-accent rounded-lg p-4">
                <ChartContainer
                  config={{
                    componentA: { label: "A", color: "var(--chart-1)" },
                    componentB: { label: "B", color: "var(--chart-2)" },
                    componentC: { label: "C", color: "var(--chart-3)" },
                  }}
                  className="h-64 w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={lamportChartData.map((d, i) => {
                        const event = allEvents[i]
                        return {
                          index: d.index,
                          A: event?.vectorClock[0] || 0,
                          B: event?.vectorClock[1] || 0,
                          C: event?.vectorClock[2] || 0,
                        }
                      })}
                    >
                      <CartesianGrid strokeDasharray="8 8" stroke="var(--muted-foreground)" opacity={0.2} />
                      <XAxis dataKey="index" stroke="var(--muted-foreground)" />
                      <YAxis stroke="var(--muted-foreground)" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line type="monotone" dataKey="A" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="B" stroke="var(--chart-2)" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="C" stroke="var(--chart-3)" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </DashboardCard>
          )}
        </div>
      </div>

      {allEvents.length > 0 && (
        <DashboardCard title="Event Timeline" intent="default" className="mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-muted-foreground">Event ID</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Process</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Type</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Lamport</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Vector Clock</th>
                </tr>
              </thead>
              <tbody>
                {allEvents.map((event) => (
                  <tr key={event.id} className="border-b border-border hover:bg-accent transition-colors">
                    <td className="py-2 px-3 text-foreground">{event.id}</td>
                    <td className="py-2 px-3">{processes.find((p) => p.id === event.processId)?.name}</td>
                    <td className="py-2 px-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          event.type === "local"
                            ? "bg-chart-1 text-foreground"
                            : event.type === "send"
                              ? "bg-chart-2 text-foreground"
                              : "bg-chart-3 text-foreground"
                        }`}
                      >
                        {event.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-foreground">{event.lamportTime}</td>
                    <td className="py-2 px-3 text-foreground">[{event.vectorClock.join(", ")}]</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>
      )}

      <div className="flex justify-center">
        <button
          onClick={handleReset}
          className="px-8 py-3 bg-destructive text-destructive-foreground rounded font-mono text-sm font-bold hover:opacity-90 transition-opacity"
        >
          Reset All
        </button>
      </div>
    </DashboardPageLayout>
  )
}
