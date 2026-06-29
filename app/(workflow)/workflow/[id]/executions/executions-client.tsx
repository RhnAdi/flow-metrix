"use client"

import * as React from "react"
import {
  History,
  Clock,
  CheckCircle2,
  XCircle,
  PlayCircle,
  Search,
  ChevronRight,
  ArrowRight,
  Terminal,
  Activity,
  ArrowDown,
  GitBranch,
  Play,
  Webhook
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Combobox } from "@/components/ui/combobox"

interface ExecutionStep {
  nodeId: string
  nodeLabel: string
  nodeType: "trigger" | "action" | "condition"
  status: "success" | "failed" | "skipped" | "running"
  input: string
  output: string
  duration: string
}

interface Execution {
  id: string
  triggerType: "webhook" | "cron" | "form"
  status: "success" | "failed" | "running"
  startedAt: string
  duration: string
  steps: ExecutionStep[]
}

const initialExecutions: Execution[] = [
  {
    id: "run_f7c8d9e0",
    triggerType: "webhook",
    status: "success",
    startedAt: "Jun 28, 2026, 17:35:10",
    duration: "185ms",
    steps: [
      { nodeId: "trigger-1", nodeLabel: "Webhook Received", nodeType: "trigger", status: "success", input: '{\n  "email": "customer@acme.com",\n  "plan": "Enterprise"\n}', output: '{\n  "email": "customer@acme.com",\n  "plan": "Enterprise"\n}', duration: "10ms" },
      { nodeId: "condition-1", nodeLabel: "Check Plan Type", nodeType: "condition", status: "success", input: '{\n  "email": "customer@acme.com",\n  "plan": "Enterprise"\n}', output: '{\n  "result": "TRUE",\n  "fieldChecked": "plan",\n  "valueChecked": "Enterprise"\n}', duration: "25ms" },
      { nodeId: "action-1", nodeLabel: "Post to Slack Enterprise Channel", nodeType: "action", status: "success", input: '{\n  "channel": "#enterprise-alerts",\n  "text": "New Enterprise Signup: customer@acme.com"\n}', output: '{\n  "ok": true,\n  "ts": "1719602110.123456"\n}', duration: "150ms" }
    ]
  },
  {
    id: "run_a1b2c3d4",
    triggerType: "webhook",
    status: "failed",
    startedAt: "Jun 28, 2026, 17:30:15",
    duration: "45ms",
    steps: [
      { nodeId: "trigger-1", nodeLabel: "Webhook Received", nodeType: "trigger", status: "success", input: '{\n  "email": "bad-data",\n  "plan": null\n}', output: '{\n  "email": "bad-data",\n  "plan": null\n}', duration: "8ms" },
      { nodeId: "condition-1", nodeLabel: "Check Plan Type", nodeType: "condition", status: "failed", input: '{\n  "email": "bad-data",\n  "plan": null\n}', output: '{\n  "error": "Field plan is null or empty"\n}', duration: "37ms" },
      { nodeId: "action-1", nodeLabel: "Post to Slack Enterprise Channel", nodeType: "action", status: "skipped", input: "{}", output: "{}", duration: "0ms" }
    ]
  },
  {
    id: "run_k5l6m7n8",
    triggerType: "cron",
    status: "success",
    startedAt: "Jun 28, 2026, 17:00:00",
    duration: "312ms",
    steps: [
      { nodeId: "trigger-1", nodeLabel: "Hourly Backup Sync", nodeType: "trigger", status: "success", input: "{}", output: '{\n  "triggered": true,\n  "timestamp": 1719601200\n}', duration: "12ms" },
      { nodeId: "action-1", nodeLabel: "Postgres Backup Operation", nodeType: "action", status: "success", input: '{\n  "operation": "backup",\n  "tables": ["users", "transactions"]\n}', output: '{\n  "success": true,\n  "bytesSynced": 1284560\n}', duration: "300ms" }
    ]
  },
  {
    id: "run_z9y8x7w6",
    triggerType: "form",
    status: "success",
    startedAt: "Jun 28, 2026, 16:45:22",
    duration: "210ms",
    steps: [
      { nodeId: "trigger-1", nodeLabel: "Google Form Submitted", nodeType: "trigger", status: "success", input: '{\n  "google_form_email": "hello@world.com",\n  "google_form_name": "John Doe",\n  "feedback": "Great service!"\n}', output: '{\n  "google_form_email": "hello@world.com",\n  "google_form_name": "John Doe",\n  "feedback": "Great service!"\n}', duration: "15ms" },
      { nodeId: "action-1", nodeLabel: "OpenAI Customer Sentiment Analysis", nodeType: "action", status: "success", input: '{\n  "model": "gpt-4o",\n  "prompt": "Analyze feedback sentiment: Great service!"\n}', output: '{\n  "sentiment": "Positive",\n  "confidence": 0.98\n}', duration: "195ms" }
    ]
  },
  {
    id: "run_p1q2r3s4",
    triggerType: "webhook",
    status: "running",
    startedAt: "Jun 28, 2026, 17:42:01",
    duration: "Running...",
    steps: [
      { nodeId: "trigger-1", nodeLabel: "Webhook Received", nodeType: "trigger", status: "success", input: '{\n  "email": "pending@user.com"\n}', output: '{\n  "email": "pending@user.com"\n}', duration: "11ms" },
      { nodeId: "condition-1", nodeLabel: "Check Plan Type", nodeType: "condition", status: "running", input: '{\n  "email": "pending@user.com"\n}', output: "Evaluating...", duration: "Running..." }
    ]
  }
]

export function ExecutionsClient({ workflowId }: { workflowId: string }) {
  const [executions] = React.useState<Execution[]>(initialExecutions)
  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  
  // Selected execution detail inspector
  const [selectedRun, setSelectedRun] = React.useState<Execution | null>(initialExecutions[0])
  const [expandedSteps, setExpandedSteps] = React.useState<Record<string, boolean>>({})

  // Format workflow ID slug to a readable name
  const workflowName = React.useMemo(() => {
    return workflowId
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }, [workflowId])

  // Filter runs
  const filteredExecutions = React.useMemo(() => {
    return executions.filter(e => {
      const matchSearch =
        e.id.toLowerCase().includes(search.toLowerCase()) ||
        e.triggerType.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === "all" || e.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [executions, search, statusFilter])

  // Toggle step inputs/outputs inspector
  const toggleStepDetails = (stepId: string) => {
    setExpandedSteps(prev => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  // Stats calculation
  const stats = React.useMemo(() => {
    const total = executions.length
    const success = executions.filter(e => e.status === "success").length
    const rate = total > 0 ? ((success / total) * 100).toFixed(1) : "0.0"
    return { total, success, rate }
  }, [executions])

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{workflowName} Executions</h1>
          <p className="text-xs text-muted-foreground">
            Monitor real-time workflow runs, evaluate branch executions, and debug custom code input/output payloads.
          </p>
        </div>
      </div>

      {/* Grid Layout (List of Runs + Selected Trace Diagnostic) */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Left Columns: Runs Table */}
        <div className="xl:col-span-2 space-y-4">
          {/* Glassmorphic Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Total Invocations</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-foreground">{stats.total}</span>
                <span className="text-[9px] text-muted-foreground font-semibold">Runs</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Success Rate</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-emerald-500">{stats.rate}%</span>
                <span className="text-[9px] text-emerald-500/80 font-semibold">Passing</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Avg Latency</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-blue-500">188ms</span>
                <span className="text-[9px] text-blue-500/80 font-semibold">Execution</span>
              </div>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border/60 bg-card p-3 shadow-xs">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Run ID (e.g. run_f7c8...)"
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-border/80 bg-muted/20 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground shrink-0">Status:</label>
              <Combobox
                value={statusFilter}
                onValueChange={setStatusFilter}
                options={[
                  { value: "all", label: "All Runs" },
                  { value: "success", label: "Success" },
                  { value: "failed", label: "Failed" },
                  { value: "running", label: "Running" }
                ]}
                placeholder="Select Status"
                widthClassName="w-36"
              />
            </div>
          </div>

          {/* Execution History Table */}
          <div className="rounded-xl border border-border/60 bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/40 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <th className="px-4 py-3">Execution ID</th>
                    <th className="px-4 py-3">Trigger</th>
                    <th className="px-4 py-3">Started At</th>
                    <th className="px-4 py-3">Runtime</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Diagnostic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-xs">
                  {filteredExecutions.length > 0 ? (
                    filteredExecutions.map((e) => {
                      const isSelected = selectedRun?.id === e.id
                      
                      const statusColors = {
                        success: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                        failed: "text-destructive bg-destructive/10 border-destructive/20",
                        running: "text-blue-600 bg-blue-500/10 border-blue-500/20"
                      }

                      const statusIcons = {
                        success: <CheckCircle2 className="size-3 text-emerald-500" />,
                        failed: <XCircle className="size-3 text-destructive" />,
                        running: <Activity className="size-3 text-blue-500 animate-pulse" />
                      }

                      return (
                        <tr
                          key={e.id}
                          onClick={() => setSelectedRun(e)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? "bg-primary/5 hover:bg-primary/5 font-semibold" : "hover:bg-muted/10"
                          }`}
                        >
                          {/* ID */}
                          <td className="px-4 py-3.5 font-mono text-foreground font-bold">
                            {e.id}
                          </td>
                          
                          {/* Trigger Type */}
                          <td className="px-4 py-3.5 capitalize font-medium text-foreground">
                            <span className="flex items-center gap-1.5">
                              {e.triggerType === "webhook" && <Webhook className="size-3 text-teal-500" />}
                              {e.triggerType === "cron" && <Clock className="size-3 text-blue-500" />}
                              {e.triggerType === "form" && <Terminal className="size-3 text-purple-500" />}
                              <span>{e.triggerType === "cron" ? "Schedule" : e.triggerType}</span>
                            </span>
                          </td>
                          
                          {/* Started At */}
                          <td className="px-4 py-3.5 text-muted-foreground">
                            {e.startedAt}
                          </td>
                          
                          {/* Latency */}
                          <td className="px-4 py-3.5 font-mono text-muted-foreground">
                            {e.duration}
                          </td>
                          
                          {/* Status */}
                          <td className="px-4 py-3.5">
                            <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold border capitalize ${statusColors[e.status]}`}>
                              {statusIcons[e.status]}
                              {e.status}
                            </span>
                          </td>
                          
                          {/* Inspect button */}
                          <td className="px-4 py-3.5 text-right">
                            <ChevronRight className={`size-4 text-muted-foreground ml-auto transition-transform ${isSelected ? "translate-x-0.5 text-primary" : ""}`} />
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <History className="size-8 opacity-30" />
                          <p className="font-semibold text-xs text-foreground">No execution records found.</p>
                          <p className="text-[10px]">Trigger this workflow live to start collecting logs.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Execution Diagnostic Trace Inspector */}
        <div className="space-y-4">
          {selectedRun ? (
            <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xl space-y-4">
              {/* Inspector Header */}
              <div className="border-b border-border/60 pb-3 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Run Diagnostic</h3>
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold border capitalize ${
                    selectedRun.status === "success"
                      ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/20"
                      : selectedRun.status === "failed"
                      ? "text-destructive bg-destructive/10 border-destructive/20"
                      : "text-blue-600 bg-blue-500/10 border-blue-500/20"
                  }`}>
                    {selectedRun.id}
                  </span>
                </div>
                <p className="text-[10px] text-foreground font-semibold">
                  Triggered via <span className="capitalize">{selectedRun.triggerType}</span> • {selectedRun.duration}
                </p>
                <p className="text-[9px] text-muted-foreground">
                  Timestamp: {selectedRun.startedAt}
                </p>
              </div>

              {/* Steps timeline trace */}
              <div className="space-y-4 relative pl-3 border-l-2 border-border/60">
                {selectedRun.steps.map((step, idx) => {
                  const isExpanded = expandedSteps[step.nodeId] ?? false
                  const isLast = idx === selectedRun.steps.length - 1
                  
                  const typeStyles = {
                    trigger: "bg-teal-500/10 text-teal-600 border-teal-500/20 dark:text-teal-400",
                    action: "bg-primary/10 text-primary border-primary/20",
                    condition: "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400"
                  }

                  const stepStatusColors = {
                    success: "border-emerald-500/20 bg-card hover:border-emerald-500/50",
                    failed: "border-destructive/30 bg-destructive/5 hover:border-destructive/50",
                    skipped: "border-border/40 opacity-60 bg-muted/10",
                    running: "border-blue-500/20 bg-blue-500/5 animate-pulse"
                  }

                  return (
                    <div key={step.nodeId} className="relative group/step">
                      {/* Timeline dot connector */}
                      <span className={`absolute -left-[18px] top-2 h-2.5 w-2.5 rounded-full border-2 bg-background ${
                        step.status === "success" ? "border-emerald-500" : step.status === "failed" ? "border-destructive" : step.status === "running" ? "border-blue-500" : "border-muted-foreground/30"
                      }`} />

                      {/* Step Card */}
                      <div className={`rounded-lg border p-3 space-y-2 transition-all ${stepStatusColors[step.status]}`}>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className={`inline-flex px-1.5 py-0.5 rounded text-[8px] font-bold border capitalize ${typeStyles[step.nodeType]}`}>
                              {step.nodeType}
                            </span>
                            <h4 className="text-[11px] font-bold text-foreground leading-snug">
                              {step.nodeLabel}
                            </h4>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground">
                            {step.duration}
                          </span>
                        </div>

                        {/* Input/Output expander controls */}
                        {step.status !== "skipped" && (
                          <div className="pt-1.5 border-t border-border/40 flex items-center justify-between">
                            <button
                              onClick={() => toggleStepDetails(step.nodeId)}
                              className="text-[9px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <span>{isExpanded ? "Close inspection" : "Inspect payload Data"}</span>
                              <ChevronRight className={`size-3 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                            </button>
                            <span className={`text-[8.5px] font-bold uppercase ${
                              step.status === "success" ? "text-emerald-500" : step.status === "failed" ? "text-destructive" : "text-blue-500"
                            }`}>
                              {step.status}
                            </span>
                          </div>
                        )}

                        {/* Expanded Payload Inspector */}
                        {isExpanded && (
                          <div className="pt-2 space-y-2 text-[9.5px] font-mono leading-relaxed bg-muted/40 rounded p-2 border border-border/40 overflow-x-auto max-w-full">
                            <div>
                              <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest pb-0.5">Input Parameters</p>
                              <pre className="text-foreground whitespace-pre">{step.input}</pre>
                            </div>
                            <div className="border-t border-border/45 pt-1.5">
                              <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest pb-0.5">Output Response</p>
                              <pre className="text-foreground whitespace-pre">{step.output}</pre>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground bg-muted/5">
              <Activity className="size-6 text-muted-foreground/45 mx-auto mb-2" />
              <p className="text-xs font-semibold text-foreground">No run inspected.</p>
              <p className="text-[10px]">Select an execution run from the history table to view node-by-node runtime execution logs.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
