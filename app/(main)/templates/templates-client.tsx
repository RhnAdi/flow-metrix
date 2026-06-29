"use client"

import * as React from "react"
import {
  Search,
  Layers,
  Star,
  Copy,
  Check,
  ArrowRight,
  Zap,
  MessageSquare,
  Database,
  GitBranch,
  Clock,
  ShieldCheck,
  Webhook,
  Filter
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  SiWhatsapp,
  SiSlack,
  SiDiscord,
  SiTelegram,
  SiOpenai,
  SiGoogle,
  SiGooglesheets,
  SiPostgresql,
  SiFirebase
} from "react-icons/si"

interface Template {
  id: string
  name: string
  description: string
  category: string
  stars: number
  nodeCount: number
  triggerType: "webhook" | "cron" | "form"
  services: string[]
  featured?: boolean
}

const templates: Template[] = [
  {
    id: "lead-enrichment",
    name: "Lead Enrichment Pipeline",
    description: "Auto-receive leads via webhook, run AI sentiment analysis using OpenAI, then route qualified leads into a Google Sheet CRM.",
    category: "Sales & CRM",
    stars: 482,
    nodeCount: 4,
    triggerType: "webhook",
    services: ["openai", "google_sheet", "slack"],
    featured: true
  },
  {
    id: "customer-onboarding",
    name: "Customer Onboarding Automation",
    description: "Welcome new signups via Typeform, verify plan type with conditional logic, then send a personalized Slack notification.",
    category: "Customer Success",
    stars: 371,
    nodeCount: 3,
    triggerType: "form",
    services: ["slack", "google_sheet"],
    featured: true
  },
  {
    id: "ai-support-ticket",
    name: "AI Support Ticket Classifier",
    description: "Parse incoming support webhook payloads, classify urgency via Gemini AI, then assign to appropriate Telegram support channel.",
    category: "Support",
    stars: 298,
    nodeCount: 3,
    triggerType: "webhook",
    services: ["gemini", "telegram"],
    featured: true
  },
  {
    id: "slack-daily-digest",
    name: "Slack Daily Digest Bot",
    description: "Runs every morning via cron to fetch latest metrics from Postgres, summarize them using OpenAI, and post to a Slack channel.",
    category: "Reports",
    stars: 265,
    nodeCount: 3,
    triggerType: "cron",
    services: ["postgres", "openai", "slack"]
  },
  {
    id: "whatsapp-order-alert",
    name: "WhatsApp Order Confirmation",
    description: "Send instant WhatsApp messages to customers when a new order entry is inserted into Firebase in real-time.",
    category: "eCommerce",
    stars: 211,
    nodeCount: 2,
    triggerType: "webhook",
    services: ["firebase", "whatsapp"]
  },
  {
    id: "discord-github-alert",
    name: "Discord GitHub Event Router",
    description: "Parse GitHub webhook payloads, apply conditional branching for PR or Issue events, then post rich embed alerts to Discord.",
    category: "DevOps",
    stars: 189,
    nodeCount: 4,
    triggerType: "webhook",
    services: ["discord"]
  },
  {
    id: "typeform-db-sync",
    name: "Form Submissions → Postgres",
    description: "Capture Typeform submissions, validate response data through conditions, and bulk insert records into a Postgres database.",
    category: "Data Ops",
    stars: 154,
    nodeCount: 3,
    triggerType: "form",
    services: ["postgres"]
  },
  {
    id: "invoice-sync",
    name: "Stripe Invoice Sync",
    description: "Receive Stripe webhook payment events, route by plan tier with condition nodes, and log to Google Sheets and Telegram.",
    category: "Finance",
    stars: 143,
    nodeCount: 4,
    triggerType: "webhook",
    services: ["google_sheet", "telegram"]
  },
  {
    id: "ai-content-pipeline",
    name: "AI Content Generation Pipeline",
    description: "Trigger on schedule, generate blog post drafts using OpenAI GPT-4o, and store results in Firebase for review.",
    category: "Marketing",
    stars: 128,
    nodeCount: 2,
    triggerType: "cron",
    services: ["openai", "firebase"]
  }
]

const categories = ["All", "Sales & CRM", "Customer Success", "Support", "Reports", "eCommerce", "DevOps", "Data Ops", "Finance", "Marketing"]

const serviceIcons: Record<string, React.ReactNode> = {
  whatsapp: <SiWhatsapp className="size-3 text-[#25D366]" />,
  slack: <SiSlack className="size-3 text-[#4A154B] dark:text-[#E01E5A]" />,
  discord: <SiDiscord className="size-3 text-[#5865F2]" />,
  telegram: <SiTelegram className="size-3 text-[#26A5E4]" />,
  openai: <SiOpenai className="size-3 text-[#00A37F]" />,
  gemini: <SiGoogle className="size-3 text-[#4285F4]" />,
  google_sheet: <SiGooglesheets className="size-3 text-[#34A853]" />,
  postgres: <SiPostgresql className="size-3 text-[#4169E1]" />,
  firebase: <SiFirebase className="size-3 text-[#FFCA28]" />,
}

const triggerColors = {
  webhook: "text-teal-600 bg-teal-500/10 border-teal-500/20",
  cron: "text-blue-600 bg-blue-500/10 border-blue-500/20",
  form: "text-purple-600 bg-purple-500/10 border-purple-500/20"
}

const triggerIcons = {
  webhook: <Webhook className="size-2.5" />,
  cron: <Clock className="size-2.5" />,
  form: <Layers className="size-2.5" />
}

export function TemplatesClient() {
  const [search, setSearch] = React.useState("")
  const [activeCategory, setActiveCategory] = React.useState("All")
  const [clonedId, setClonedId] = React.useState<string | null>(null)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleClone = (template: Template) => {
    setClonedId(template.id)
    showToast(`"${template.name}" cloned successfully to your workspace!`)
    setTimeout(() => setClonedId(null), 2000)
  }

  const filtered = React.useMemo(() => {
    return templates.filter(t => {
      const matchSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      const matchCategory = activeCategory === "All" || t.category === activeCategory
      return matchSearch && matchCategory
    })
  }, [search, activeCategory])

  const featured = filtered.filter(t => t.featured)
  const rest = filtered.filter(t => !t.featured)

  return (
    <div className="flex-1 space-y-6 p-6 overflow-y-auto bg-background h-full relative w-full">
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
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Layers className="size-6 text-muted-foreground" />
            <span>Workflow Templates</span>
          </h1>
          <p className="text-xs text-muted-foreground">
            Browse {templates.length} pre-built automation templates — clone any into your workspace with a single click.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-border/80 bg-muted/20 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 flex-wrap">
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

      {/* Featured Templates */}
      {featured.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Star className="size-3.5 text-amber-500 fill-amber-500" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Featured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map(t => (
              <TemplateCard
                key={t.id}
                template={t}
                isFeatured
                isCloned={clonedId === t.id}
                onClone={handleClone}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Other Templates */}
      {rest.length > 0 && (
        <div className="space-y-3">
          {featured.length > 0 && (
            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">All Templates</h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map(t => (
              <TemplateCard
                key={t.id}
                template={t}
                isCloned={clonedId === t.id}
                onClone={handleClone}
              />
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground rounded-xl border border-dashed border-border bg-muted/5">
          <Layers className="size-8 opacity-30 mx-auto mb-2" />
          <p className="font-semibold text-xs text-foreground">No templates found.</p>
          <p className="text-[10px]">Try adjusting your search or category filter above.</p>
        </div>
      )}
    </div>
  )
}

function TemplateCard({
  template,
  isFeatured,
  isCloned,
  onClone
}: {
  template: Template
  isFeatured?: boolean
  isCloned: boolean
  onClone: (t: Template) => void
}) {
  return (
    <div className={`group/card rounded-xl border bg-card p-4 space-y-3 shadow-xs hover:shadow-md transition-all flex flex-col ${
      isFeatured ? "border-primary/30 hover:border-primary/60" : "border-border/60 hover:border-border"
    }`}>
      {/* Card Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {isFeatured && (
              <Star className="size-3 text-amber-500 fill-amber-500 shrink-0" />
            )}
            <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold border capitalize ${triggerColors[template.triggerType]}`}>
              {triggerIcons[template.triggerType]}
              {template.triggerType === "cron" ? "Schedule" : template.triggerType}
            </span>
          </div>
          <h3 className="text-xs font-bold text-foreground leading-snug truncate" title={template.name}>
            {template.name}
          </h3>
        </div>
        <div className="flex items-center gap-0.5 text-[9px] text-muted-foreground font-semibold shrink-0">
          <Star className="size-2.5 text-amber-400 fill-amber-400" />
          <span>{template.stars}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-[10px] text-muted-foreground leading-relaxed flex-1">
        {template.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-border/40 gap-2">
        {/* Services icons + node count */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {template.services.slice(0, 4).map((s, i) => (
              <span key={i} className="flex h-5 w-5 items-center justify-center rounded-md bg-muted/60 border border-border/60">
                {serviceIcons[s] ?? <Zap className="size-2.5" />}
              </span>
            ))}
          </div>
          <span className="text-[9px] text-muted-foreground font-semibold">
            {template.nodeCount} nodes
          </span>
        </div>

        {/* Clone Button */}
        <Button
          size="sm"
          variant={isFeatured ? "default" : "outline"}
          onClick={() => onClone(template)}
          className="h-7 text-[10px] gap-1 font-bold cursor-pointer shrink-0"
        >
          {isCloned ? (
            <><Check className="size-3 text-emerald-400" /> Cloned!</>
          ) : (
            <><Copy className="size-3" /> Clone</>
          )}
        </Button>
      </div>
    </div>
  )
}
