"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Settings2,
  Save,
  AlertTriangle,
  Trash2,
  Check,
  ShieldAlert,
  Hourglass,
  Layers,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  HelpCircle
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Combobox } from "@/components/ui/combobox"

export function SettingsClient({ workflowId }: { workflowId: string }) {
  const router = useRouter()

  // Format workflow ID slug to a readable name
  const defaultName = React.useMemo(() => {
    return workflowId
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }, [workflowId])

  // Form States
  const [name, setName] = React.useState(defaultName)
  const [desc, setDesc] = React.useState("Automated pipeline triggered by inbound data to process steps on canvas.")
  const [concurrency, setConcurrency] = React.useState("unlimited")
  const [timeout, setTimeoutSec] = React.useState(120)
  const [errorHandling, setErrorHandling] = React.useState("retry")
  const [isActive, setIsActive] = React.useState(true)

  // Simulation states
  const [isSaving, setIsSaving] = React.useState(false)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Handle Save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    setTimeout(() => {
      setIsSaving(false)
      showToast("Workflow settings saved successfully!")
    }, 800)
  }

  // Handle Delete Simulation
  const handleDeleteWorkflow = () => {
    if (confirm(`Are you sure you want to permanently delete the workflow "${name}"? This action is irreversible.`)) {
      showToast("Deleting workflow and wiping canvas...")
      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative mx-auto w-full">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-border/80 bg-card p-3 shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
          <p className="text-xs font-semibold text-foreground flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald-500" />
            {toastMessage}
          </p>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Settings2 className="size-6 text-muted-foreground" />
            <span>Workflow Settings</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            Configure execution thresholds, concurrent thread bounds, system parameters, and delete the automation.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: General Info */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border/40 pb-2">
            General Configuration
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Workflow Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Lead Enrichment App"
                className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Slug (ID) */}
            <div className="space-y-1.5 col-span-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                <span>Workflow Unique ID</span>
                <span title="Readonly identifier slug used in URLs and Webhooks">
                  <HelpCircle className="size-3 text-muted-foreground/60" />
                </span>
              </label>
              <input
                readOnly
                value={workflowId}
                className="w-full h-8 rounded-lg border border-border/80 bg-muted/40 px-3 text-xs font-mono text-muted-foreground cursor-not-allowed focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Workflow Description</label>
            <textarea
              value={desc}
              rows={3}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Describe the operational goals of this automation logic..."
              className="w-full rounded-lg border border-border/80 bg-muted/20 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all leading-relaxed"
            />
          </div>
        </div>

        {/* Section 2: Concurrency & Runtime settings */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b border-border/40 pb-2">
            Execution Parameters
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Concurrency Limit */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Layers className="size-3 text-muted-foreground" />
                <span>Concurrency Limits</span>
              </label>
              <Combobox
                value={concurrency}
                onValueChange={setConcurrency}
                options={[
                  { value: "unlimited", label: "Unlimited Execution Threads" },
                  { value: "single", label: "Single Run Queue (FIFO)" },
                  { value: "five", label: "Max 5 Concurrent Runs" }
                ]}
                placeholder="Choose limit"
                widthClassName="w-full"
              />
            </div>

            {/* Execution Timeout */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <Hourglass className="size-3 text-muted-foreground" />
                <span>Runtime Timeout (sec)</span>
              </label>
              <input
                type="number"
                required
                min={5}
                max={3600}
                value={timeout}
                onChange={(e) => setTimeoutSec(Number(e.target.value))}
                className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Error Handling */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                <ShieldAlert className="size-3 text-muted-foreground" />
                <span>Node Failure Strategy</span>
              </label>
              <select
                value={errorHandling}
                onChange={(e) => setErrorHandling(e.target.value)}
                className="w-full h-8 rounded-lg border border-border/80 bg-background px-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all cursor-pointer"
              >
                <option value="abort">Abort Execution Immediately</option>
                <option value="retry">Retry step up to 3 times</option>
                <option value="ignore">Ignore error and skip node</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Danger Zone */}
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 space-y-4 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-widest text-destructive border-b border-destructive/20 pb-2 flex items-center gap-2">
            <AlertTriangle className="size-4" />
            <span>Danger Zone</span>
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">
                {isActive ? "Deactivate Workflow Listeners" : "Activate Workflow Listeners"}
              </p>
              <p className="text-[10px] text-muted-foreground">
                Temporarily pause webhook handlers, cron schedules, and active form listeners.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsActive(!isActive)
                showToast(`Workflow status switched to ${!isActive ? "Active" : "Inactive"}`)
              }}
              className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              {isActive ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  Active
                  <ToggleRight className="size-5 ml-1.5" />
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                  Disabled
                  <ToggleLeft className="size-5 ml-1.5" />
                </span>
              )}
            </button>
          </div>

          <div className="border-t border-destructive/10 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">Delete this Workflow</p>
              <p className="text-[10px] text-muted-foreground">
                Permanently purge this workflow's canvas nodes, history logs, and encrypted credentials.
              </p>
            </div>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDeleteWorkflow}
              className="h-8 text-xs font-semibold shrink-0 cursor-pointer"
            >
              <Trash2 className="size-3.5 mr-1.5" />
              Delete Workflow
            </Button>
          </div>
        </div>

        {/* Submit Save Button */}
        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="submit"
            disabled={isSaving}
            className="h-9 gap-2 font-semibold shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all cursor-pointer"
          >
            <Save className="size-4" />
            <span>{isSaving ? "Saving Settings..." : "Save Configuration"}</span>
          </Button>
        </div>
      </form>
    </div>
  )
}
