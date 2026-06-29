"use client"

import * as React from "react"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Clock,
  Activity,
  CheckCircle2,
  XCircle,
  Zap,
  AlertTriangle,
  Workflow,
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react"

import { Button } from "@/components/ui/button"

interface WorkflowStat {
  id: string
  name: string
  runs: number
  successRate: number
  errors: number
  status: "active" | "paused"
}

interface IncidentLog {
  id: string
  workflowName: string
  nodeLabel: string
  timestamp: string
  errorMessage: string
}

const mockWorkflowStats: WorkflowStat[] = [
  { id: "lead-enrichment", name: "Lead Enrichment Flow", runs: 5842, successRate: 99.8, errors: 11, status: "active" },
  { id: "customer-onboarding", name: "Customer Onboarding Route", runs: 4210, successRate: 98.6, errors: 59, status: "active" },
  { id: "slack-notifications", name: "Slack Notification Router", runs: 3206, successRate: 100.0, errors: 0, status: "paused" },
  { id: "invoice-sync", name: "Stripe Invoice Sync", runs: 1584, successRate: 97.4, errors: 41, status: "active" }
]

const mockIncidents: IncidentLog[] = [
  { id: "inc-1", workflowName: "Stripe Invoice Sync", nodeLabel: "Postgres Sync", timestamp: "5 mins ago", errorMessage: "FATAL: connection limit exceeded for user postgres" },
  { id: "inc-2", workflowName: "Customer Onboarding Route", nodeLabel: "Send Welcome Email", timestamp: "25 mins ago", errorMessage: "401 unauthorized: SendGrid API Key has been revoked" },
  { id: "inc-3", workflowName: "Lead Enrichment Flow", nodeLabel: "OpenAI Analysis", timestamp: "1 hour ago", errorMessage: "RateLimitError: You exceeded your current quota" }
]

export function AnalyticsClient() {
  const [timeframe, setTimeframe] = React.useState("7d")
  const [hoveredPoint, setHoveredPoint] = React.useState<number | null>(null)

  // Chart Data
  const chartData = React.useMemo(() => {
    // Return mock points for SVG line drawing
    // Monday to Sunday success values
    return [
      { label: "Mon", runs: 1200, errors: 20 },
      { label: "Tue", runs: 1500, errors: 35 },
      { label: "Wed", runs: 1100, errors: 12 },
      { label: "Thu", runs: 1800, errors: 8 },
      { label: "Fri", runs: 2400, errors: 45 },
      { label: "Sat", runs: 1300, errors: 15 },
      { label: "Sun", runs: 1600, errors: 10 }
    ]
  }, [timeframe])

  // Compute SVG Line coordinates based on chartData
  // width: 680, height: 180. Padding left: 30, padding right: 10, padding top: 15, padding bottom: 20
  const pointsString = React.useMemo(() => {
    const w = 640
    const h = 145
    const maxVal = Math.max(...chartData.map(d => d.runs))
    return chartData.map((d, index) => {
      const x = 30 + (index * (w / (chartData.length - 1)))
      const y = 10 + (h - (d.runs / maxVal) * h)
      return `${x},${y}`
    }).join(" ")
  }, [chartData])

  const fillPointsString = React.useMemo(() => {
    const w = 640
    const h = 145
    const maxVal = Math.max(...chartData.map(d => d.runs))
    const firstX = 30
    const lastX = 30 + ((chartData.length - 1) * (w / (chartData.length - 1)))
    const bottomY = 160
    const path = chartData.map((d, index) => {
      const x = 30 + (index * (w / (chartData.length - 1)))
      const y = 10 + (h - (d.runs / maxVal) * h)
      return `${x},${y}`
    }).join(" ")
    return `${firstX},${bottomY} ${path} ${lastX},${bottomY}`
  }, [chartData])

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <BarChart3 className="size-6 text-muted-foreground" />
            <span>Workspace Analytics</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            Monitor real-time workflow invocation rates, pass percentages, execution durations, and external API error thresholds.
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1.5 bg-muted/40 p-1 border border-border/60 rounded-lg w-fit shrink-0">
          <button
            onClick={() => setTimeframe("24h")}
            className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all cursor-pointer ${
              timeframe === "24h" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            24h
          </button>
          <button
            onClick={() => setTimeframe("7d")}
            className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all cursor-pointer ${
              timeframe === "7d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeframe("30d")}
            className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all cursor-pointer ${
              timeframe === "30d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            30 Days
          </button>
        </div>
      </div>

      {/* Grid: Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Executions */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-2 shadow-xs hover:border-primary/45 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Total Invocations</span>
            <Activity className="size-4 text-primary" />
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl font-bold font-mono text-foreground">14,842</p>
            <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <TrendingUp className="size-3" />
              <span>+12.4% vs last period</span>
            </p>
          </div>
        </div>

        {/* Success Rate */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-2 shadow-xs hover:border-emerald-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Success Rate</span>
            <CheckCircle2 className="size-4 text-emerald-500" />
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl font-bold font-mono text-foreground">99.4%</p>
            <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <TrendingUp className="size-3" />
              <span>+0.2% vs last period</span>
            </p>
          </div>
        </div>

        {/* Avg Duration */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-2 shadow-xs hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Avg Latency</span>
            <Clock className="size-4 text-blue-500" />
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl font-bold font-mono text-foreground">142ms</p>
            <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
              <TrendingDown className="size-3" />
              <span>-15ms optimization gain</span>
            </p>
          </div>
        </div>

        {/* Error Count */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-2 shadow-xs hover:border-destructive/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Error Events</span>
            <XCircle className="size-4 text-destructive" />
          </div>
          <div className="space-y-0.5">
            <p className="text-2xl font-bold font-mono text-foreground">111</p>
            <p className="text-[10px] text-destructive font-semibold flex items-center gap-1">
              <TrendingUp className="size-3" />
              <span>+4.2% failure spike</span>
            </p>
          </div>
        </div>
      </div>

      {/* Grid: SVG chart and incident log */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Line Chart (Invocations Tracker) */}
        <div className="lg:col-span-2 rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <h3 className="text-xs font-bold text-foreground">Daily Invocations Trend</h3>
              <p className="text-[10px] text-muted-foreground">Success volume & error margins tracked weekly</p>
            </div>
            <div className="flex items-center gap-3 text-[9px] font-bold text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Success Run
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-destructive" />
                Error spike
              </span>
            </div>
          </div>

          {/* responsive SVG wrapper */}
          <div className="relative w-full overflow-x-auto min-h-[200px]">
            <svg className="w-full min-w-[660px]" height="180" viewBox="0 0 680 180" fill="none">
              {/* Linear Gradients */}
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="30" y1="10" x2="670" y2="10" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="3" />
              <line x1="30" y1="47.5" x2="670" y2="47.5" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="3" />
              <line x1="30" y1="85" x2="670" y2="85" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="3" />
              <line x1="30" y1="122.5" x2="670" y2="122.5" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="3" />
              <line x1="30" y1="160" x2="670" y2="160" stroke="currentColor" strokeOpacity="0.1" />

              {/* Success Area Fill under line */}
              <polygon points={fillPointsString} fill="url(#areaGrad)" />

              {/* Success Line */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pointsString}
              />

              {/* Points interaction circles */}
              {chartData.map((d, idx) => {
                const w = 640
                const h = 145
                const maxVal = Math.max(...chartData.map(pt => pt.runs))
                const x = 30 + (idx * (w / (chartData.length - 1)))
                const y = 10 + (h - (d.runs / maxVal) * h)
                const isHovered = hoveredPoint === idx

                return (
                  <g key={idx} className="cursor-pointer">
                    {/* Hover hotspot */}
                    <circle
                      cx={x}
                      cy={y}
                      r="12"
                      fill="transparent"
                      onMouseEnter={() => setHoveredPoint(idx)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    {/* Success Point Circle */}
                    <circle
                      cx={x}
                      cy={y}
                      r={isHovered ? "5" : "3.5"}
                      fill="#10b981"
                      stroke="white"
                      strokeWidth="2"
                      className="transition-all duration-150 pointer-events-none"
                    />

                    {/* Red failure error bars at the bottom */}
                    <rect
                      x={x - 2}
                      y={160 - (d.errors * 0.8)}
                      width="4"
                      height={d.errors * 0.8}
                      fill="#ef4444"
                      rx="1"
                      className="opacity-70 pointer-events-none"
                    />

                    {/* Weekday Label */}
                    <text
                      x={x}
                      y="176"
                      fill="currentColor"
                      className="text-[9px] fill-muted-foreground font-semibold font-mono"
                      textAnchor="middle"
                    >
                      {d.label}
                    </text>

                    {/* Tooltip on Hover */}
                    {isHovered && (
                      <g>
                        <rect
                          x={x > 500 ? x - 100 : x + 10}
                          y={y - 25}
                          width="90"
                          height="35"
                          rx="4"
                          fill="black"
                          className="opacity-80"
                        />
                        <text
                          x={x > 500 ? x - 92 : x + 18}
                          y={y - 14}
                          fill="white"
                          className="text-[8.5px] font-bold font-mono"
                        >
                          Runs: {d.runs}
                        </text>
                        <text
                          x={x > 500 ? x - 92 : x + 18}
                          y={y - 3}
                          fill="#ef4444"
                          className="text-[8.5px] font-bold font-mono"
                        >
                          Errors: {d.errors}
                        </text>
                      </g>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Live Incident Log Feed */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <div>
              <h3 className="text-xs font-bold text-foreground">Incident logs</h3>
              <p className="text-[10px] text-muted-foreground">Recent external node execution crashes</p>
            </div>
            <AlertTriangle className="size-4 text-amber-500" />
          </div>

          <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1">
            {mockIncidents.map((inc) => (
              <div key={inc.id} className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 space-y-1">
                <div className="flex items-center justify-between text-[9px] font-bold">
                  <span className="text-destructive uppercase">{inc.workflowName}</span>
                  <span className="text-muted-foreground font-normal">{inc.timestamp}</span>
                </div>
                <h4 className="text-[10px] font-bold text-foreground leading-snug">
                  Failed Step: <span className="font-mono">{inc.nodeLabel}</span>
                </h4>
                <p className="text-[9.5px] font-mono text-muted-foreground leading-relaxed truncate" title={inc.errorMessage}>
                  {inc.errorMessage}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow Performance Table */}
      <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <div>
            <h3 className="text-xs font-bold text-foreground">Active Workflows Efficiency</h3>
            <p className="text-[10px] text-muted-foreground">Comparing execution volumes, rate metrics, and status across files</p>
          </div>
          <Workflow className="size-4 text-muted-foreground" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-3">Workflow Name</th>
                <th className="px-4 py-3">Total Invocations</th>
                <th className="px-4 py-3">Success Rate</th>
                <th className="px-4 py-3">Failures</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 text-xs">
              {mockWorkflowStats.map((stat) => {
                const isActive = stat.status === "active"
                return (
                  <tr key={stat.id} className="hover:bg-muted/10 transition-colors">
                    {/* Name */}
                    <td className="px-4 py-3.5 font-bold text-foreground">
                      {stat.name}
                    </td>

                    {/* Total Invocations */}
                    <td className="px-4 py-3.5 font-mono text-muted-foreground">
                      {stat.runs.toLocaleString()} runs
                    </td>

                    {/* Success Rate */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden shrink-0">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${stat.successRate}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold text-foreground">
                          {stat.successRate}%
                        </span>
                      </div>
                    </td>

                    {/* Failures */}
                    <td className="px-4 py-3.5 font-mono text-destructive font-semibold">
                      {stat.errors > 0 ? `${stat.errors} failed` : "0 failed"}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5 text-right">
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold border capitalize ${
                        isActive
                          ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/20"
                          : "text-zinc-500 bg-zinc-500/10 border-zinc-500/20"
                      }`}>
                        {stat.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
