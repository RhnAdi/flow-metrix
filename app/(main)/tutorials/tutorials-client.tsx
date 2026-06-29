"use client"

import * as React from "react"
import {
  BookOpen,
  Search,
  Play,
  Clock,
  ChevronRight,
  Star,
  Filter,
  GraduationCap,
  Zap,
  Video,
  FileText,
  CheckCircle2,
  Lock,
  ArrowRight,
  Layers
} from "lucide-react"

interface Tutorial {
  id: string
  title: string
  description: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced"
  type: "video" | "article"
  durationMin: number
  completed?: boolean
  locked?: boolean
  featured?: boolean
  chapters?: number
  thumbnail?: string
}

const tutorials: Tutorial[] = [
  {
    id: "getting-started",
    title: "Getting Started with Flow Metrix",
    description: "Build your very first automated workflow in under 10 minutes. Learn about Trigger, Action, and Condition nodes.",
    category: "Fundamentals",
    level: "Beginner",
    type: "video",
    durationMin: 8,
    featured: true,
    chapters: 3,
  },
  {
    id: "webhook-trigger",
    title: "Using Webhooks as Triggers",
    description: "Configure an HTTP webhook trigger, parse incoming JSON payloads, and forward them to downstream action nodes.",
    category: "Fundamentals",
    level: "Beginner",
    type: "video",
    durationMin: 12,
    featured: true,
    chapters: 4,
  },
  {
    id: "condition-branching",
    title: "Condition Nodes & Branching Logic",
    description: "Use IF/ELSE conditional nodes to split your workflow into multiple execution paths based on data values.",
    category: "Fundamentals",
    level: "Beginner",
    type: "article",
    durationMin: 7,
    featured: true,
    chapters: 3,
  },
  {
    id: "openai-integration",
    title: "Integrating OpenAI GPT-4o",
    description: "Connect OpenAI to your workflow to classify text, generate summaries, or extract structured data from raw inputs.",
    category: "AI & LLM",
    level: "Intermediate",
    type: "video",
    durationMin: 18,
    chapters: 5,
  },
  {
    id: "google-sheets-sync",
    title: "Syncing Data to Google Sheets",
    description: "Automatically log workflow outputs to a Google Sheet — ideal for CRM pipelines, reporting, and audit logging.",
    category: "Integrations",
    level: "Beginner",
    type: "article",
    durationMin: 10,
    chapters: 3,
  },
  {
    id: "slack-notifications",
    title: "Rich Slack Notifications",
    description: "Build a Slack notification action with dynamic block kit formatting, @mentions, and conditional routing.",
    category: "Integrations",
    level: "Intermediate",
    type: "video",
    durationMin: 14,
    chapters: 4,
  },
  {
    id: "cron-scheduling",
    title: "Scheduling Workflows with Cron",
    description: "Learn CRON syntax to schedule recurring workflows — from hourly reports to monthly data syncs.",
    category: "Fundamentals",
    level: "Beginner",
    type: "article",
    durationMin: 6,
    chapters: 2,
  },
  {
    id: "variables-env",
    title: "Using Workflow Variables & Secrets",
    description: "Store sensitive credentials and reusable config values as environment variables scoped to a single workflow.",
    category: "Advanced Patterns",
    level: "Intermediate",
    type: "article",
    durationMin: 9,
    chapters: 3,
  },
  {
    id: "postgres-query",
    title: "Running SQL Queries with PostgreSQL",
    description: "Connect your workflow to a Postgres database, run parameterized queries, and map results to downstream nodes.",
    category: "Integrations",
    level: "Intermediate",
    type: "video",
    durationMin: 16,
    chapters: 4,
  },
  {
    id: "error-handling",
    title: "Error Handling & Retry Strategies",
    description: "Configure exponential backoff, conditional failure paths, and alert notifications for failed workflow executions.",
    category: "Advanced Patterns",
    level: "Advanced",
    type: "video",
    durationMin: 22,
    locked: true,
    chapters: 6,
  },
  {
    id: "multi-workflow-chain",
    title: "Chaining Multiple Workflows",
    description: "Design modular, reusable workflow chains using webhook triggers to orchestrate complex multi-step automation.",
    category: "Advanced Patterns",
    level: "Advanced",
    type: "article",
    durationMin: 20,
    locked: true,
    chapters: 5,
  },
  {
    id: "firebase-realtime",
    title: "Firebase Real-time Data Pipelines",
    description: "Use Firebase Firestore as both a trigger and action target to build event-driven real-time automation pipelines.",
    category: "Integrations",
    level: "Advanced",
    type: "video",
    durationMin: 25,
    locked: true,
    chapters: 6,
  }
]

const categories = ["All", "Fundamentals", "Integrations", "AI & LLM", "Advanced Patterns"]

const levelColors: Record<Tutorial["level"], string> = {
  Beginner: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
  Intermediate: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  Advanced: "text-purple-600 bg-purple-500/10 border-purple-500/20"
}

function TypeIcon({ type, className = "size-3" }: { type: Tutorial["type"]; className?: string }) {
  return type === "video"
    ? <Video className={className} />
    : <FileText className={className} />
}

export function TutorialsClient() {
  const [search, setSearch] = React.useState("")
  const [activeCategory, setActiveCategory] = React.useState("All")
  const [activeLevel, setActiveLevel] = React.useState<string>("All")

  const levels = ["All", "Beginner", "Intermediate", "Advanced"]

  const filtered = React.useMemo(() => {
    return tutorials.filter(t => {
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      const matchCategory = activeCategory === "All" || t.category === activeCategory
      const matchLevel = activeLevel === "All" || t.level === activeLevel
      return matchSearch && matchCategory && matchLevel
    })
  }, [search, activeCategory, activeLevel])

  const featured = filtered.filter(t => t.featured)
  const rest = filtered.filter(t => !t.featured)

  const completedCount = tutorials.filter(t => t.completed).length
  const totalUnlocked = tutorials.filter(t => !t.locked).length

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative w-full">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <BookOpen className="size-6 text-muted-foreground" />
            <span>Tutorials</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            {tutorials.length} guides across videos and articles — from first workflow to advanced patterns.
          </p>
        </div>

        {/* Progress Card */}
        <div className="shrink-0 rounded-xl border border-border/60 bg-card px-4 py-3 flex items-center gap-4 shadow-xs min-w-[220px]">
          <GraduationCap className="size-8 text-primary opacity-70 shrink-0" />
          <div className="space-y-1.5 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Your Progress</p>
            <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / totalUnlocked) * 100}%` }}
              />
            </div>
            <p className="text-[10px] font-semibold text-foreground">
              {completedCount} / {totalUnlocked} completed
            </p>
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center flex-wrap">
        {/* Search */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tutorials..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-border/80 bg-muted/20 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
          />
        </div>

        {/* Category chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <Filter className="size-3.5 text-muted-foreground shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                  : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground bg-muted/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Level chips */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {levels.map(lv => (
            <button
              key={lv}
              onClick={() => setActiveLevel(lv)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                activeLevel === lv
                  ? "bg-foreground text-background border-foreground"
                  : "border-border/60 text-muted-foreground hover:text-foreground bg-muted/20"
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
      </div>

      {/* Featured / Start Here */}
      {featured.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="size-3.5 text-primary" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Start Here</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featured.map((t, idx) => (
              <TutorialCard key={t.id} tutorial={t} index={idx + 1} isFeatured />
            ))}
          </div>
        </div>
      )}

      {/* All Other Tutorials */}
      {rest.length > 0 && (
        <div className="space-y-3">
          {featured.length > 0 && (
            <div className="flex items-center gap-2">
              <BookOpen className="size-3.5 text-muted-foreground" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">All Tutorials</h2>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((t, idx) => (
              <TutorialCard key={t.id} tutorial={t} index={featured.length + idx + 1} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground rounded-xl border border-dashed border-border bg-muted/5">
          <BookOpen className="size-8 opacity-30 mx-auto mb-2" />
          <p className="font-semibold text-xs text-foreground">No tutorials found.</p>
          <p className="text-[10px]">Try adjusting your search or filter above.</p>
        </div>
      )}
    </div>
  )
}

function TutorialCard({
  tutorial,
  index,
  isFeatured
}: {
  tutorial: Tutorial
  index: number
  isFeatured?: boolean
}) {
  const isLocked = tutorial.locked

  return (
    <div className={`group/card rounded-xl border bg-card flex flex-col transition-all shadow-xs ${
      isLocked
        ? "opacity-60 border-border/40 cursor-not-allowed"
        : isFeatured
          ? "border-primary/30 hover:border-primary/60 hover:shadow-md cursor-pointer"
          : "border-border/60 hover:border-border hover:shadow-md cursor-pointer"
    }`}>
      {/* Thumbnail / Gradient Banner */}
      <div className={`relative rounded-t-xl h-24 flex items-center justify-center overflow-hidden ${
        isFeatured
          ? "bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"
          : "bg-gradient-to-br from-muted/60 to-muted/20"
      }`}>
        {/* Step number badge */}
        <div className="absolute top-2 left-2 h-5 w-5 rounded-full bg-background/80 border border-border/60 flex items-center justify-center text-[9px] font-bold text-muted-foreground">
          {index}
        </div>

        {/* Level badge */}
        <div className="absolute top-2 right-2">
          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold border ${levelColors[tutorial.level]}`}>
            {tutorial.level}
          </span>
        </div>

        {/* Center icon */}
        {isLocked ? (
          <Lock className="size-8 text-muted-foreground/40" />
        ) : tutorial.type === "video" ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 border border-border/60 shadow-sm group-hover/card:scale-110 transition-transform">
            <Play className="size-4 text-primary ml-0.5" />
          </div>
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 border border-border/60 shadow-sm group-hover/card:scale-110 transition-transform">
            <FileText className="size-4 text-muted-foreground" />
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 space-y-2">
        {/* Type + Duration */}
        <div className="flex items-center gap-2 text-[9px] font-bold text-muted-foreground uppercase tracking-wide">
          <TypeIcon type={tutorial.type} className="size-2.5" />
          <span>{tutorial.type}</span>
          <span className="text-border">•</span>
          <Clock className="size-2.5" />
          <span>{tutorial.durationMin} min</span>
          {tutorial.chapters && (
            <>
              <span className="text-border">•</span>
              <Layers className="size-2.5" />
              <span>{tutorial.chapters} parts</span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xs font-bold text-foreground leading-snug">
          {tutorial.title}
        </h3>

        {/* Description */}
        <p className="text-[10px] text-muted-foreground leading-relaxed flex-1">
          {tutorial.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40 mt-auto">
          <span className="text-[9px] font-semibold text-muted-foreground px-1.5 py-0.5 rounded bg-muted/50 border border-border/40">
            {tutorial.category}
          </span>

          {isLocked ? (
            <span className="flex items-center gap-1 text-[9px] font-bold text-muted-foreground">
              <Lock className="size-2.5" /> Locked
            </span>
          ) : tutorial.completed ? (
            <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500">
              <CheckCircle2 className="size-3" /> Completed
            </span>
          ) : (
            <button className="flex items-center gap-1 text-[9px] font-bold text-primary hover:gap-1.5 transition-all">
              {tutorial.type === "video" ? "Watch" : "Read"}
              <ChevronRight className="size-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

