"use client"

import * as React from "react"
import {
  Webhook,
  Clock,
  Clipboard,
  Copy,
  Check,
  ExternalLink,
  Code,
  Send,
  RefreshCw,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Database,
  ArrowRight,
  Eye,
  Settings
} from "lucide-react"

import { Button } from "@/components/ui/button"

export function TriggersClient({ workflowId }: { workflowId: string }) {
  const [webhookActive, setWebhookActive] = React.useState(true)
  const [cronActive, setCronActive] = React.useState(false)
  const [formActive, setFormActive] = React.useState(true)
  
  // Feedback states
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Format workflow ID slug to a readable name
  const workflowName = React.useMemo(() => {
    return workflowId
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }, [workflowId])

  // Mock URLs
  const baseUrl = "https://api.flowmetrix.io/v1"
  const webhookUrl = `${baseUrl}/webhooks/${workflowId}`
  const formUrl = `https://flowmetrix.io/forms/${workflowId}`
  const curlCommand = `curl -X POST ${webhookUrl} \\\n  -H "Content-Type: application/json" \\\n  -d '{\n    "email": "lead@company.com",\n    "name": "Jane Doe",\n    "value": 15000\n  }'`
  const iframeSnippet = `<iframe\n  src="${formUrl}"\n  width="100%"\n  height="500px"\n  frameborder="0"\n  style="border:1px solid #e2e8f0; border-radius:8px;"\n></iframe>`

  // Handle copy utility
  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    showToast("Copied to clipboard!")
    setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-border/80 bg-card p-3 shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
          <p className="text-xs font-semibold text-foreground flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald-500" />
            {toastMessage}
          </p>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{workflowName} Data Triggers</h1>
          <p className="text-xs text-muted-foreground">
            Expose and manage public entry points, webhook triggers, cron schedules, or embedded feedback forms.
          </p>
        </div>
      </div>

      {/* Grid of entry-point triggers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Card 1: Webhook Endpoint */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/10 border border-teal-500/20">
                <Webhook className="size-4 text-teal-500" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">Webhook Endpoint</h3>
                <p className="text-[10px] text-muted-foreground">Receive live POST payloads</p>
              </div>
            </div>
            {/* Toggle Status */}
            <button
              onClick={() => {
                setWebhookActive(!webhookActive)
                showToast(`Webhook trigger ${!webhookActive ? "enabled" : "disabled"}`)
              }}
              className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              {webhookActive ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Active
                  <ToggleRight className="size-5 ml-1" />
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                  Inactive
                  <ToggleLeft className="size-5 ml-1" />
                </span>
              )}
            </button>
          </div>

          {/* Webhook URL bar */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Your Webhook URL</label>
            <div className="flex gap-2">
              <input
                readOnly
                value={webhookUrl}
                className="flex-1 h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-[11px] font-mono text-muted-foreground select-all focus:outline-none"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy("webhook", webhookUrl)}
                className="h-8 gap-1.5 font-semibold text-xs shrink-0 cursor-pointer"
              >
                {copiedKey === "webhook" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                <span>Copy</span>
              </Button>
            </div>
          </div>

          {/* Testing cURL snippet */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">cURL Tester Command</label>
              <button
                onClick={() => handleCopy("curl", curlCommand)}
                className="text-[9px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "curl" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                <span>Copy Command</span>
              </button>
            </div>
            <pre className="text-[10px] font-mono leading-relaxed bg-muted/40 rounded-lg p-3 border border-border/40 overflow-x-auto text-foreground">
              {curlCommand}
            </pre>
          </div>
        </div>

        {/* Card 2: Published Form Share */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 border border-purple-500/20">
                <Database className="size-4 text-purple-500" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">Public Capture Form</h3>
                <p className="text-[10px] text-muted-foreground">Share links or embed form</p>
              </div>
            </div>
            {/* Toggle Status */}
            <button
              onClick={() => {
                setFormActive(!formActive)
                showToast(`Feedback Form ${!formActive ? "enabled" : "disabled"}`)
              }}
              className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              {formActive ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live
                  <ToggleRight className="size-5 ml-1" />
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                  Draft
                  <ToggleLeft className="size-5 ml-1" />
                </span>
              )}
            </button>
          </div>

          {/* Form URL bar */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Form Share Link</label>
            <div className="flex gap-2">
              <input
                readOnly
                value={formUrl}
                className="flex-1 h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-[11px] font-mono text-muted-foreground select-all focus:outline-none"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy("formUrl", formUrl)}
                className="h-8 gap-1.5 font-semibold text-xs shrink-0 cursor-pointer"
              >
                {copiedKey === "formUrl" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                <span>Copy</span>
              </Button>
              <a
                href={formUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-8 items-center gap-1 px-2.5 rounded-lg border border-border/80 bg-muted/20 hover:bg-muted text-foreground transition-colors"
              >
                <ExternalLink className="size-3" />
              </a>
            </div>
          </div>

          {/* Embedding Frame Snippet */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">HTML Iframe Embed Code</label>
              <button
                onClick={() => handleCopy("iframe", iframeSnippet)}
                className="text-[9px] font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === "iframe" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                <span>Copy Embed</span>
              </button>
            </div>
            <pre className="text-[10px] font-mono leading-relaxed bg-muted/40 rounded-lg p-3 border border-border/40 overflow-x-auto text-foreground">
              {iframeSnippet}
            </pre>
          </div>
        </div>

        {/* Card 3: Cron Scheduler Info */}
        <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4 shadow-xs relative col-span-1 md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Clock className="size-4 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-foreground">Schedule / Cron Timer</h3>
                <p className="text-[10px] text-muted-foreground">Time-based workflow execution triggers</p>
              </div>
            </div>
            {/* Toggle Status */}
            <button
              onClick={() => {
                setCronActive(!cronActive)
                showToast(`Cron scheduler trigger ${!cronActive ? "enabled" : "disabled"}`)
              }}
              className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            >
              {cronActive ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Active
                  <ToggleRight className="size-5 ml-1" />
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                  Paused
                  <ToggleLeft className="size-5 ml-1" />
                </span>
              )}
            </button>
          </div>

          {/* Cron configuration details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border/40 pt-4">
            <div className="space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Cron Expression</p>
              <p className="text-xs font-mono font-bold text-foreground bg-muted/50 w-fit px-2 py-0.5 rounded border border-border/80">
                0 * * * *
              </p>
              <p className="text-[9px] text-muted-foreground">Evaluates to: "Every Hour"</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Last Executed</p>
              <p className="text-xs font-semibold text-foreground">
                Jun 28, 2026, 17:00:00
              </p>
              <p className="text-[9px] text-muted-foreground">Status: Success (312ms)</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Next Simulated Run</p>
              <p className="text-xs font-semibold text-foreground">
                Jun 28, 2026, 18:00:00
              </p>
              <p className="text-[9px] text-blue-500 font-semibold flex items-center gap-0.5">
                <RefreshCw className="size-2.5 animate-spin" />
                Auto-queued
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
