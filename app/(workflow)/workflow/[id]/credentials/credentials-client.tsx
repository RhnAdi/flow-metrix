"use client"

import * as React from "react"
import {
  Trash2,
  Plus,
  Search,
  KeyRound,
  Check,
  X,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Activity,
  Unplug
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Combobox } from "@/components/ui/combobox"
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

interface Credential {
  id: string
  name: string
  provider: string
  status: "connected" | "expired" | "failed"
  lastUsed: string
}

const initialCredentials: Credential[] = [
  { id: "1", name: "Slack Production Workspace", provider: "slack", status: "connected", lastUsed: "3 mins ago" },
  { id: "2", name: "Main OpenAI API Key", provider: "openai", status: "connected", lastUsed: "12 mins ago" },
  { id: "3", name: "Marketing Google Sheet OAuth", provider: "google_sheet", status: "expired", lastUsed: "2 days ago" },
  { id: "4", name: "Postgres Production Database", provider: "postgres", status: "connected", lastUsed: "Just now" },
]

export function CredentialsClient({ workflowId }: { workflowId: string }) {
  const [credentials, setCredentials] = React.useState<Credential[]>(initialCredentials)
  const [search, setSearch] = React.useState("")
  const [providerFilter, setProviderFilter] = React.useState("all")

  // Form Panel State
  const [isFormOpen, setIsFormOpen] = React.useState(false)
  
  // Form input states
  const [connName, setConnName] = React.useState("")
  const [selectedProvider, setSelectedProvider] = React.useState("openai")
  const [apiKey, setApiKey] = React.useState("")
  const [dbHost, setDbHost] = React.useState("")
  const [dbUser, setDbUser] = React.useState("")

  // Simulation states
  const [isTesting, setIsTesting] = React.useState(false)
  const [testResult, setTestResult] = React.useState<"success" | "error" | null>(null)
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

  // Provider Icons Mapping
  const providerLogos: Record<string, React.ReactNode> = {
    whatsapp: <SiWhatsapp className="size-4 text-[#25D366]" />,
    slack: <SiSlack className="size-4 text-[#4A154B] dark:text-[#E01E5A]" />,
    discord: <SiDiscord className="size-4 text-[#5865F2]" />,
    telegram: <SiTelegram className="size-4 text-[#26A5E4]" />,
    openai: <SiOpenai className="size-4 text-[#00A37F]" />,
    gemini: <SiGoogle className="size-4 text-[#4285F4]" />,
    google_sheet: <SiGooglesheets className="size-4 text-[#34A853]" />,
    postgres: <SiPostgresql className="size-4 text-[#4169E1]" />,
    firebase: <SiFirebase className="size-4 text-[#FFCA28]" />,
  }

  const providerNames: Record<string, string> = {
    whatsapp: "WhatsApp API",
    slack: "Slack Workspace",
    discord: "Discord App",
    telegram: "Telegram Bot",
    openai: "OpenAI Platform",
    gemini: "Google Gemini API",
    google_sheet: "Google Sheets OAuth",
    postgres: "PostgreSQL Database",
    firebase: "Firebase Admin SDK",
  }

  // Open Form
  const handleAddClick = () => {
    setConnName("")
    setSelectedProvider("openai")
    setApiKey("")
    setDbHost("")
    setDbUser("")
    setTestResult(null)
    setIsFormOpen(true)
  }

  // Delete Connection
  const handleDeleteClick = (id: string) => {
    const target = credentials.find(c => c.id === id)
    setCredentials(prev => prev.filter(c => c.id !== id))
    if (target) {
      showToast(`Connection "${target.name}" disconnected and deleted.`)
    }
  }

  // Simulate Connection Test
  const handleTestConnection = () => {
    if (!connName.trim()) {
      showToast("Please enter a connection name first.")
      return
    }

    setIsTesting(true)
    setTestResult(null)
    
    setTimeout(() => {
      setIsTesting(false)
      // Simulating a success rate
      if (selectedProvider === "postgres" && !dbHost.trim()) {
        setTestResult("error")
        showToast("Host address is required for PostgreSQL connection test.")
      } else if (!apiKey.trim() && selectedProvider !== "postgres") {
        setTestResult("error")
        showToast("Authorization key is missing.")
      } else {
        setTestResult("success")
        showToast("Credentials connection test succeeded!")
      }
    }, 1200)
  }

  // Handle Save
  const handleSaveConnection = (e: React.FormEvent) => {
    e.preventDefault()
    if (!connName.trim()) return

    const newConn: Credential = {
      id: Date.now().toString(),
      name: connName.trim(),
      provider: selectedProvider,
      status: "connected",
      lastUsed: "Just now"
    }

    setCredentials(prev => [newConn, ...prev])
    showToast(`Integration "${connName}" registered successfully`)
    setIsFormOpen(false)
  }

  // Filter connections
  const filteredCredentials = React.useMemo(() => {
    return credentials.filter(c => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        providerNames[c.provider]?.toLowerCase().includes(search.toLowerCase())
      const matchProvider = providerFilter === "all" || c.provider === providerFilter
      return matchSearch && matchProvider
    })
  }, [credentials, search, providerFilter])

  // Count active stats
  const stats = React.useMemo(() => {
    const total = credentials.length
    const connected = credentials.filter(c => c.status === "connected").length
    const failed = total - connected
    return { total, connected, failed }
  }, [credentials])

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

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{workflowName} Credentials</h1>
          <p className="text-xs text-muted-foreground">
            Manage your API keys, secure OAuth accounts, and database integration connection strings safely.
          </p>
        </div>
        <Button
          onClick={handleAddClick}
          className="h-9 shrink-0 gap-2 font-semibold shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all cursor-pointer"
        >
          <Plus className="size-4" />
          <span>Add Connection</span>
        </Button>
      </div>

      {/* Dynamic Grid Layout (Table List + Sidebar Form) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Table & Filters */}
        <div className={`space-y-4 transition-all duration-300 ${isFormOpen ? "lg:col-span-2" : "lg:col-span-3"}`}>
          {/* Glassmorphic Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Authorized Accounts</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-foreground">{stats.total}</span>
                <span className="text-[9px] text-muted-foreground font-semibold">Total</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Healthy</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-emerald-500">{stats.connected}</span>
                <span className="text-[9px] text-emerald-500/80 font-semibold flex items-center gap-0.5">
                  ✓ Verified
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Action Required</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-destructive">{stats.failed}</span>
                <span className="text-[9px] text-destructive/80 font-semibold">Needs Auth</span>
              </div>
            </div>
          </div>

          {/* Filter Controls Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border/60 bg-card p-3 shadow-xs">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search connection name..."
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-border/80 bg-muted/20 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Provider Filter */}
            <div className="flex items-center gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground shrink-0">Service:</label>
              <Combobox
                value={providerFilter}
                onValueChange={setProviderFilter}
                options={[
                  { value: "all", label: "All Integrations" },
                  { value: "whatsapp", label: "WhatsApp API" },
                  { value: "slack", label: "Slack App" },
                  { value: "discord", label: "Discord Bot" },
                  { value: "telegram", label: "Telegram Bot" },
                  { value: "openai", label: "OpenAI Service" },
                  { value: "google_sheet", label: "Google Sheets" },
                  { value: "postgres", label: "PostgreSQL Database" },
                  { value: "firebase", label: "Firebase Service" }
                ]}
                placeholder="Select Service"
                widthClassName="w-40"
              />
            </div>
          </div>

          {/* Connection Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredCredentials.length > 0 ? (
              filteredCredentials.map((c) => {
                const isHealthy = c.status === "connected"
                return (
                  <div
                    key={c.id}
                    className={`rounded-xl border bg-card p-4 space-y-3.5 shadow-xs relative transition-all group/card ${
                      isHealthy ? "border-border/60 hover:border-primary/40" : "border-destructive/30 bg-destructive/5 hover:border-destructive/60"
                    }`}
                  >
                    {/* Header: Logo and Delete */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted/60 border border-border/60">
                        {providerLogos[c.provider] ?? <KeyRound className="size-4" />}
                      </div>
                      <button
                        onClick={() => handleDeleteClick(c.id)}
                        className="opacity-0 group-hover/card:opacity-100 p-1.5 rounded-lg border border-border/80 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all cursor-pointer"
                        title="Delete connection"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-foreground truncate" title={c.name}>
                        {c.name}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">
                        {providerNames[c.provider] || c.provider}
                      </p>
                    </div>

                    {/* Footer Stats & Status */}
                    <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                      <span className="text-[9px] text-muted-foreground">
                        Used: {c.lastUsed}
                      </span>
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold border capitalize ${
                          isHealthy
                            ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/20"
                            : "text-destructive bg-destructive/10 border-destructive/20 animate-pulse"
                        }`}
                      >
                        {isHealthy ? "Verified" : c.status}
                      </span>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="col-span-full text-center py-16 text-muted-foreground rounded-xl border border-dashed border-border p-6 bg-muted/5">
                <div className="flex flex-col items-center justify-center gap-2">
                  <Unplug className="size-8 opacity-30" />
                  <p className="font-semibold text-xs text-foreground">No credentials connected.</p>
                  <p className="text-[10px]">Add integration accounts to resolve this workflow's variables dependencies.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Sidebar Form (Slides open alongside the list) */}
        {isFormOpen && (
          <div className="rounded-xl border border-border/80 bg-card shadow-xl p-5 space-y-4 animate-in slide-in-from-right-10 duration-200">
            {/* Form Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-foreground">Add Connection</h3>
                <p className="text-[10px] text-muted-foreground">Connect an API token or workspace account</p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSaveConnection} className="space-y-4">
              {/* Provider Selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Service Provider</label>
                <Combobox
                  value={selectedProvider}
                  onValueChange={(val) => {
                    setSelectedProvider(val)
                    setTestResult(null)
                  }}
                  options={[
                    { value: "whatsapp", label: "WhatsApp API Connection" },
                    { value: "slack", label: "Slack Workspace Auth" },
                    { value: "discord", label: "Discord Bot Token" },
                    { value: "telegram", label: "Telegram Bot API" },
                    { value: "openai", label: "OpenAI Platform Keys" },
                    { value: "gemini", label: "Google Gemini API Auth" },
                    { value: "google_sheet", label: "Google Sheets OAuth" },
                    { value: "postgres", label: "PostgreSQL Database Credentials" },
                    { value: "firebase", label: "Firebase Service Key" }
                  ]}
                  placeholder="Select Service"
                  widthClassName="w-[280px]"
                />
              </div>

              {/* Connection Label */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Connection Display Name</label>
                <input
                  required
                  value={connName}
                  onChange={(e) => setConnName(e.target.value)}
                  placeholder="E.g. Production Slack Chatbot"
                  className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
              </div>

              {/* Contextual Config Parameters */}
              {selectedProvider === "postgres" ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Connection Host</label>
                    <input
                      required
                      value={dbHost}
                      onChange={(e) => setDbHost(e.target.value)}
                      placeholder="db.example.com"
                      className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">User</label>
                    <input
                      required
                      value={dbUser}
                      onChange={(e) => setDbUser(e.target.value)}
                      placeholder="postgres"
                      className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Password</label>
                    <input
                      required
                      type="password"
                      placeholder="••••••••"
                      className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">API Token / Secret Key</label>
                  <input
                    required
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="E.g. sk-proj-••••••••"
                    className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                </div>
              )}

              {/* Testing Controls Panel */}
              <div className="rounded-lg border border-border/60 bg-muted/20 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Test Integration</span>
                  {testResult === "success" && (
                    <span className="text-[9px] font-bold text-emerald-500 flex items-center gap-0.5">
                      ✓ Verified Healthy
                    </span>
                  )}
                  {testResult === "error" && (
                    <span className="text-[9px] font-bold text-destructive flex items-center gap-0.5">
                      ⚠ Test Failed
                    </span>
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isTesting}
                  onClick={handleTestConnection}
                  className="w-full h-8 text-[11px] gap-2 font-semibold hover:bg-muted/80 shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`size-3 text-muted-foreground ${isTesting ? "animate-spin" : ""}`} />
                  <span>{isTesting ? "Testing endpoint API..." : "Test Connection"}</span>
                </Button>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  disabled={testResult !== "success"}
                  className="flex-1 h-8 text-xs font-semibold cursor-pointer"
                >
                  Save Connection
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 h-8 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </Button>
              </div>
              
              {testResult !== "success" && (
                <p className="text-[9px] text-muted-foreground text-center italic">
                  * Verify and test the connection successfully before saving.
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
