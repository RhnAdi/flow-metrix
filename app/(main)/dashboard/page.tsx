import type { Metadata } from "next"
import Link from "next/link"
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Play,
  TrendingUp,
  XCircle,
  Zap,
  Plus,
  ArrowRight,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Dashboard — Flow Metrix",
  description:
    "Monitor and manage all your automated workflows, track execution stats, and oversee your entire Flow Metrix workspace from one central dashboard.",
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────

const stats = [
  {
    label: "Total Executions",
    value: "74,250",
    change: "+12.4%",
    positive: true,
    icon: Activity,
    accent: "text-teal-500",
    bg: "bg-teal-500/10",
  },
  {
    label: "Success Rate",
    value: "98.3%",
    change: "+0.8%",
    positive: true,
    icon: CheckCircle2,
    accent: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "Avg. Run Time",
    value: "1.24s",
    change: "-0.3s",
    positive: true,
    icon: Clock,
    accent: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    label: "Active Workflows",
    value: "3 / 4",
    change: "1 paused",
    positive: false,
    icon: Zap,
    accent: "text-amber-500",
    bg: "bg-amber-500/10",
  },
]

const workflows = [
  {
    id: "lead-enrichment",
    name: "Lead Enrichment Flow",
    emoji: "🚀",
    isActive: true,
    lastRun: "2 min ago",
    executions: 24180,
    successRate: 99.1,
    avgTime: "0.9s",
  },
  {
    id: "customer-onboarding",
    name: "Customer Onboarding Route",
    emoji: "🤝",
    isActive: true,
    lastRun: "18 min ago",
    executions: 18430,
    successRate: 97.8,
    avgTime: "1.4s",
  },
  {
    id: "slack-notifications",
    name: "Slack Notification Router",
    emoji: "💬",
    isActive: false,
    lastRun: "3 hours ago",
    executions: 9110,
    successRate: 95.4,
    avgTime: "0.6s",
  },
  {
    id: "invoice-sync",
    name: "Stripe Invoice Sync",
    emoji: "💰",
    isActive: true,
    lastRun: "5 min ago",
    executions: 22530,
    successRate: 99.6,
    avgTime: "1.8s",
  },
]

const recentActivity = [
  { id: 1, workflow: "Lead Enrichment Flow", emoji: "🚀", status: "success", time: "2 min ago",  duration: "0.87s" },
  { id: 2, workflow: "Stripe Invoice Sync",  emoji: "💰", status: "success", time: "5 min ago",  duration: "1.92s" },
  { id: 3, workflow: "Lead Enrichment Flow", emoji: "🚀", status: "success", time: "7 min ago",  duration: "0.91s" },
  { id: 4, workflow: "Customer Onboarding",  emoji: "🤝", status: "failed",  time: "18 min ago", duration: "3.12s" },
  { id: 5, workflow: "Stripe Invoice Sync",  emoji: "💰", status: "success", time: "22 min ago", duration: "1.74s" },
  { id: 6, workflow: "Lead Enrichment Flow", emoji: "🚀", status: "success", time: "30 min ago", duration: "0.83s" },
]

// ─── Page ───────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6 bg-muted/20 min-h-screen">

      {/* ── Page Title ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Overview of your automation workspace
          </p>
        </div>
        <Link
          href="/workflow/new-workflow"
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold shadow-md shadow-primary/10 transition-colors"
        >
          <Plus className="size-3.5" />
          New Workflow
        </Link>
      </div>

      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border/60 bg-card p-4 shadow-sm flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
              <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`size-3.5 ${stat.accent}`} />
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground tracking-tight">{stat.value}</p>
              <p className={`text-[10px] font-semibold mt-0.5 flex items-center gap-0.5 ${stat.positive ? "text-emerald-500" : "text-amber-500"}`}>
                <TrendingUp className="size-3" />
                {stat.change} this month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Content: Workflow List + Recent Activity ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* Workflow Table (3/5) */}
        <div className="lg:col-span-3 rounded-xl border border-border/60 bg-card shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
            <h2 className="text-sm font-bold text-foreground">Your Workflows</h2>
            <Link
              href="/dashboard"
              className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors font-medium"
            >
              View all <ArrowRight className="size-3" />
            </Link>
          </div>

          <div className="divide-y divide-border/40">
            {workflows.map((wf) => (
              <Link
                key={wf.id}
                href={`/workflow/${wf.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/40 transition-colors group"
              >
                {/* Emoji + Status dot */}
                <div className="relative shrink-0">
                  <span className="text-xl leading-none">{wf.emoji}</span>
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card ${
                      wf.isActive ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
                    }`}
                  />
                </div>

                {/* Name + last run */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {wf.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Last run {wf.lastRun}
                  </p>
                </div>

                {/* Stats */}
                <div className="hidden md:flex items-center gap-5 shrink-0 text-right">
                  <div>
                    <p className="text-xs font-bold text-foreground">{wf.successRate}%</p>
                    <p className="text-[9px] text-muted-foreground">Success</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{wf.avgTime}</p>
                    <p className="text-[9px] text-muted-foreground">Avg time</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{wf.executions.toLocaleString()}</p>
                    <p className="text-[9px] text-muted-foreground">Total runs</p>
                  </div>
                </div>

                <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity (2/5) */}
        <div className="lg:col-span-2 rounded-xl border border-border/60 bg-card shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
            <h2 className="text-sm font-bold text-foreground">Recent Activity</h2>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full font-mono font-semibold">
              Live
            </span>
          </div>

          <div className="divide-y divide-border/40">
            {recentActivity.map((log) => (
              <div key={log.id} className="flex items-center gap-3 px-5 py-3">
                {/* Status icon */}
                {log.status === "success" ? (
                  <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="size-3.5 text-destructive shrink-0" />
                )}

                {/* Workflow name */}
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold text-foreground truncate">
                    {log.emoji} {log.workflow}
                  </p>
                  <p className="text-[9px] text-muted-foreground mt-0.5">{log.time}</p>
                </div>

                {/* Duration */}
                <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                  {log.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="rounded-xl border border-border/60 bg-card shadow-sm p-5">
        <h2 className="text-sm font-bold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "New Workflow", icon: Plus, href: "/workflow/new-workflow", color: "text-teal-500 bg-teal-500/10" },
            { label: "Run All Active", icon: Play, href: "#", color: "text-emerald-500 bg-emerald-500/10" },
            { label: "View Logs", icon: Activity, href: "#", color: "text-violet-500 bg-violet-500/10" },
            { label: "Execution History", icon: Clock, href: "#", color: "text-amber-500 bg-amber-500/10" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-2.5 rounded-lg border border-border/60 p-3 hover:bg-muted/40 hover:border-border transition-colors group"
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-md shrink-0 ${action.color}`}>
                <action.icon className="size-3.5" />
              </span>
              <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
