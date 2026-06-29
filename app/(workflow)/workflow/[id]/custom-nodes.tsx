"use client"

import { Handle, Position, type NodeProps } from "@xyflow/react"
import { Zap, Play, GitBranch, Mail, Database, Globe, Clock, Webhook } from "lucide-react"

import {
  SiWhatsapp,
  SiSlack,
  SiDiscord,
  SiTelegram,
  SiOpenai,
  SiGoogle,
  SiGooglesheets,
  SiPostgresql,
  SiFirebase,
  SiGoogleforms,
  SiTypeform
} from "react-icons/si"
import { FiFileText } from "react-icons/fi"

// ─── Shared Types ────────────────────────────────────────────────────────────

type NodeData = {
  label: string
  description?: string
  icon?: string
  service?: string
  formType?: string
  formIntegrationProvider?: string
  conditionField?: string
  conditionOperator?: string
  conditionValue?: string
  actionService?: string
}

// Icon map for dynamic icon rendering
const iconMap: Record<string, React.ReactNode> = {
  zap:      <Zap className="size-3.5" />,
  play:     <Play className="size-3.5" />,
  branch:   <GitBranch className="size-3.5" />,
  mail:     <Mail className="size-3.5" />,
  database: <Database className="size-3.5" />,
  globe:    <Globe className="size-3.5" />,
  clock:    <Clock className="size-3.5" />,
  webhook:  <Webhook className="size-3.5" />,
}

const serviceIconMap: Record<string, React.ReactNode> = {
  webhook: <Webhook className="size-2.5 text-teal-600 dark:text-teal-400" />,
  cron: <Clock className="size-2.5 text-teal-600 dark:text-teal-400" />,
  form: <FiFileText className="size-2.5 text-teal-600 dark:text-teal-400" />,
}

const actionIconMap: Record<string, React.ReactNode> = {
  whatsapp: <SiWhatsapp className="size-2.5 text-[#25D366]" />,
  slack: <SiSlack className="size-2.5 text-[#4A154B] dark:text-[#E01E5A]" />,
  discord: <SiDiscord className="size-2.5 text-[#5865F2]" />,
  telegram: <SiTelegram className="size-2.5 text-[#26A5E4]" />,
  openai: <SiOpenai className="size-2.5 text-[#00A37F]" />,
  gemini: <SiGoogle className="size-2.5 text-[#4285F4]" />,
  google_sheet: <SiGooglesheets className="size-2.5 text-[#34A853]" />,
  postgres: <SiPostgresql className="size-2.5 text-[#4169E1]" />,
  firebase: <SiFirebase className="size-2.5 text-[#FFCA28]" />,
}

// ─── Trigger Node ─────────────────────────────────────────────────────────────
// Entry point of a workflow. No input handle, only output.

export function TriggerNode({ data, selected }: NodeProps) {
  const d = data as NodeData
  return (
    <div
      className={`
        min-w-[160px] rounded-xl border bg-card shadow-md transition-all duration-150
        ${selected
          ? "border-teal-500 shadow-teal-500/20 shadow-lg ring-2 ring-teal-500/30"
          : "border-teal-500/40 hover:border-teal-500/70 hover:shadow-teal-500/10"
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-xl bg-teal-500/10 px-3 py-2 border-b border-teal-500/20">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-500 text-white shrink-0">
            {iconMap[d.icon as string] ?? <Zap className="size-3.5" />}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Trigger
          </span>
        </div>
        {d.service && (
          <div className="flex items-center gap-1 text-[9px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-500/10 dark:bg-teal-500/20 px-1.5 py-0.5 rounded border border-teal-500/25 shrink-0 scale-90 origin-right">
            {d.service === "form" && d.formIntegrationProvider ? (
              <>
                {d.formIntegrationProvider === "google" && <SiGoogleforms className="size-2.5 text-[#7248B9]" />}
                {d.formIntegrationProvider === "typeform" && <SiTypeform className="size-2.5 text-foreground" />}
                {d.formIntegrationProvider === "jotform" && <FiFileText className="size-2.5 text-[#FA7600]" />}
                <span className="capitalize">{d.formIntegrationProvider}</span>
              </>
            ) : (
              <>
                {serviceIconMap[d.service]}
                <span className="capitalize">{d.service === "cron" ? "Schedule" : d.service}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-foreground leading-snug">{d.label}</p>
        {d.description && (
          <p className="mt-0.5 text-[10px] text-muted-foreground leading-snug">{d.description}</p>
        )}
      </div>

      {/* Output handle only */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-teal-500 !border-2 !border-background"
      />
    </div>
  )
}

// ─── Action Node ──────────────────────────────────────────────────────────────
// Middle steps — sends email, calls API, updates DB, etc.

export function ActionNode({ data, selected }: NodeProps) {
  const d = data as NodeData
  return (
    <div
      className={`
        min-w-[160px] rounded-xl border bg-card shadow-md transition-all duration-150
        ${selected
          ? "border-primary shadow-primary/20 shadow-lg ring-2 ring-primary/30"
          : "border-border/70 hover:border-primary/50 hover:shadow-primary/10"
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-xl bg-muted/60 px-3 py-2 border-b border-border/50">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-primary-foreground shrink-0">
            {iconMap[d.icon as string] ?? <Play className="size-3.5" />}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Action
          </span>
        </div>
        {d.actionService && (
          <div className="flex items-center gap-1 text-[9px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20 shrink-0 scale-90 origin-right">
            {actionIconMap[d.actionService]}
            <span className="capitalize">
              {d.actionService === "google_sheet"
                ? "Sheets"
                : d.actionService === "postgres"
                ? "Postgres"
                : d.actionService}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-foreground leading-snug">{d.label}</p>
        {d.description && (
          <p className="mt-0.5 text-[10px] text-muted-foreground leading-snug">{d.description}</p>
        )}
      </div>

      {/* Input + Output handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-primary !border-2 !border-background"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-primary !border-2 !border-background"
      />
    </div>
  )
}

// ─── Condition Node ───────────────────────────────────────────────────────────
// Branching logic: if / else. Two output handles (true / false).

export function ConditionNode({ data, selected }: NodeProps) {
  const d = data as NodeData
  return (
    <div
      className={`
        min-w-[160px] rounded-xl border bg-card shadow-md transition-all duration-150
        ${selected
          ? "border-amber-500 shadow-amber-500/20 shadow-lg ring-2 ring-amber-500/30"
          : "border-amber-500/40 hover:border-amber-500/70 hover:shadow-amber-500/10"
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between rounded-t-xl bg-amber-500/10 px-3 py-2 border-b border-amber-500/20">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-500 text-white shrink-0">
            <GitBranch className="size-3.5" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Condition
          </span>
        </div>
        {d.conditionField && (
          <div className="flex items-center gap-1 text-[8px] font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-500/20 px-1.5 py-0.5 rounded border border-amber-500/25 shrink-0 scale-90 origin-right max-w-[80px] truncate" title={`${d.conditionField} ${d.conditionOperator === "equals" ? "==" : d.conditionOperator === "contains" ? "contains" : d.conditionOperator === "exists" ? "exists" : "is_empty"} ${d.conditionValue ?? ""}`}>
            <span>
              {d.conditionField} {d.conditionOperator === "equals" ? "==" : d.conditionOperator === "contains" ? "contains" : d.conditionOperator === "exists" ? "exists" : "is_empty"}{" "}
              {d.conditionOperator !== "exists" && d.conditionOperator !== "is_empty" && d.conditionValue && `"${d.conditionValue}"`}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-foreground leading-snug">{d.label}</p>
        {d.description && (
          <p className="mt-0.5 text-[10px] text-muted-foreground leading-snug">{d.description}</p>
        )}
        {/* True / False labels above the output handles */}
        <div className="flex justify-between mt-2 text-[9px] font-bold">
          <span className="text-emerald-500">TRUE</span>
          <span className="text-destructive">FALSE</span>
        </div>
      </div>

      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-amber-500 !border-2 !border-background"
      />
      {/* True output (left) */}
      <Handle
        id="true"
        type="source"
        position={Position.Bottom}
        style={{ left: "30%" }}
        className="!w-2.5 !h-2.5 !bg-emerald-500 !border-2 !border-background"
      />
      {/* False output (right) */}
      <Handle
        id="false"
        type="source"
        position={Position.Bottom}
        style={{ left: "70%" }}
        className="!w-2.5 !h-2.5 !bg-destructive !border-2 !border-background"
      />
    </div>
  )
}

// ─── Node Types Map ───────────────────────────────────────────────────────────
// Register all custom node types here for use in <ReactFlow nodeTypes={...} />

export const nodeTypes = {
  trigger:   TriggerNode,
  action:    ActionNode,
  condition: ConditionNode,
}
