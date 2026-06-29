"use client"

import * as React from "react"
import {
  Trash2,
  Edit3,
  Plus,
  Search,
  KeyRound,
  Eye,
  EyeOff,
  Copy,
  Check,
  Braces,
  Settings,
  X,
  FileCode,
  Lock,
  Unlock,
  Coins,
  ShieldCheck
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Combobox } from "@/components/ui/combobox"

interface Variable {
  id: string
  key: string
  value: string
  type: "string" | "number" | "boolean" | "secret"
  description: string
  isSecretVisible?: boolean
}

const initialVariables: Variable[] = [
  { id: "1", key: "SENDGRID_SENDER_EMAIL", value: "welcome@flowmetrix.io", type: "string", description: "Sender email for outbound announcement nodes" },
  { id: "2", key: "MAX_RETRIES", value: "3", type: "number", description: "Max attempts for external action request failures" },
  { id: "3", key: "ENABLE_DEBUG_LOGS", value: "true", type: "boolean", description: "Toggle verbose logs output for workflow steps execution" },
  { id: "4", key: "OPENAI_API_KEY", value: "sk-proj-aBcDeF1234567890GhIjKlMnOpQrStUvWxYz", type: "secret", description: "Authentication bearer token for openai chatgpt completions" },
  { id: "5", key: "SLACK_WEBHOOK_URL", value: "https://hooks.slack.com/services/T0000/B0000/Xxx", type: "secret", description: "Incoming slack channel web hook integration endpoint" },
]

export function VariablesClient({ workflowId }: { workflowId: string }) {
  const [variables, setVariables] = React.useState<Variable[]>(initialVariables)
  const [search, setSearch] = React.useState("")
  const [typeFilter, setTypeFilter] = React.useState("all")
  
  // Form panel states
  const [isFormOpen, setIsFormOpen] = React.useState(false)
  const [editingVariable, setEditingVariable] = React.useState<Variable | null>(null)
  
  // Form input states
  const [formKey, setFormKey] = React.useState("")
  const [formValue, setFormValue] = React.useState("")
  const [formType, setFormType] = React.useState("string")
  const [formDesc, setFormDesc] = React.useState("")
  
  // Feedback states
  const [copiedId, setCopiedId] = React.useState<string | null>(null)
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

  // Handle opening form for adding
  const handleAddClick = () => {
    setEditingVariable(null)
    setFormKey("")
    setFormValue("")
    setFormType("string")
    setFormDesc("")
    setIsFormOpen(true)
  }

  // Handle opening form for editing
  const handleEditClick = (variable: Variable) => {
    setEditingVariable(variable)
    setFormKey(variable.key)
    setFormValue(variable.value)
    setFormType(variable.type)
    setFormDesc(variable.description)
    setIsFormOpen(true)
  }

  // Handle deleting a variable
  const handleDeleteClick = (id: string) => {
    const target = variables.find(v => v.id === id)
    setVariables(prev => prev.filter(v => v.id !== id))
    if (editingVariable?.id === id) {
      setIsFormOpen(false)
    }
    if (target) {
      showToast(`Variable "${target.key}" successfully deleted`)
    }
  }

  // Handle toggling secret key visibility
  const handleToggleSecret = (id: string) => {
    setVariables(prev =>
      prev.map(v => (v.id === id ? { ...v, isSecretVisible: !v.isSecretVisible } : v))
    )
  }

  // Handle copying variable value
  const handleCopyValue = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    showToast("Copied value to clipboard!")
    setTimeout(() => setCopiedId(null), 2000)
  }

  // Handle submitting form (add or edit)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Enforce UPPERCASE alphanumeric underscore key naming
    const sanitizedKey = formKey.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_")
    if (!sanitizedKey) {
      showToast("Variable name is required.")
      return
    }

    if (editingVariable) {
      // Edit
      setVariables(prev =>
        prev.map(v =>
          v.id === editingVariable.id
            ? {
                ...v,
                key: sanitizedKey,
                value: formValue.trim(),
                type: formType as any,
                description: formDesc.trim(),
              }
            : v
        )
      )
      showToast(`Variable "${sanitizedKey}" updated`)
    } else {
      // Add
      if (variables.some(v => v.key === sanitizedKey)) {
        showToast(`Variable "${sanitizedKey}" already exists.`)
        return
      }

      const newVar: Variable = {
        id: Date.now().toString(),
        key: sanitizedKey,
        value: formValue.trim(),
        type: formType as any,
        description: formDesc.trim(),
      }
      setVariables(prev => [...prev, newVar])
      showToast(`Variable "${sanitizedKey}" added successfully`)
    }

    setIsFormOpen(false)
  }

  // Filter variables
  const filteredVariables = React.useMemo(() => {
    return variables.filter(v => {
      const matchSearch =
        v.key.toLowerCase().includes(search.toLowerCase()) ||
        v.description.toLowerCase().includes(search.toLowerCase())
      const matchType = typeFilter === "all" || v.type === typeFilter
      return matchSearch && matchType
    })
  }, [variables, search, typeFilter])

  // Count types
  const stats = React.useMemo(() => {
    const total = variables.length
    const secrets = variables.filter(v => v.type === "secret").length
    const standard = total - secrets
    return { total, secrets, standard }
  }, [variables])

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
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{workflowName} Variables</h1>
          <p className="text-xs text-muted-foreground">
            Configure system constants, static values, and encrypted API secrets for your automation canvas.
          </p>
        </div>
        <Button
          onClick={handleAddClick}
          className="h-9 shrink-0 gap-2 font-semibold shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all cursor-pointer"
        >
          <Plus className="size-4" />
          <span>Add Variable</span>
        </Button>
      </div>

      {/* Dynamic Grid Layout (Table List + Sidebar Form) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Table & Filters */}
        <div className={`space-y-4 transition-all duration-300 ${isFormOpen ? "lg:col-span-2" : "lg:col-span-3"}`}>
          {/* Glassmorphic Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Total Variables</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-foreground">{stats.total}</span>
                <span className="text-[9px] text-muted-foreground font-semibold">Active</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Standard Config</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-foreground">{stats.standard}</span>
                <span className="text-[9px] text-muted-foreground font-semibold">Plaintext</span>
              </div>
            </div>
            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-1 hover:bg-muted/30 transition-all">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Secrets & Keys</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-amber-500">{stats.secrets}</span>
                <span className="text-[9px] text-amber-500/80 font-semibold flex items-center gap-0.5">
                  <Lock className="size-2.5 shrink-0" />
                  Encrypted
                </span>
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
                placeholder="Search key or description..."
                className="w-full h-9 pl-9 pr-4 rounded-lg border border-border/80 bg-muted/20 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Type Category Filter */}
            <div className="flex items-center gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground shrink-0">Type:</label>
              <Combobox
                value={typeFilter}
                onValueChange={setTypeFilter}
                options={[
                  { value: "all", label: "All Types" },
                  { value: "string", label: "String" },
                  { value: "number", label: "Number" },
                  { value: "boolean", label: "Boolean" },
                  { value: "secret", label: "Secret" }
                ]}
                placeholder="Select Type"
                widthClassName="w-36"
              />
            </div>
          </div>

          {/* Variables Table */}
          <div className="rounded-xl border border-border/60 bg-card shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/40 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <th className="px-4 py-3">Variable Key</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Value</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-xs">
                  {filteredVariables.length > 0 ? (
                    filteredVariables.map((v) => {
                      const isSecret = v.type === "secret"
                      const displayValue = isSecret && !v.isSecretVisible ? "••••••••••••••••" : v.value
                      
                      const badgeColors = {
                        string: "text-teal-600 bg-teal-500/10 border-teal-500/20",
                        number: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                        boolean: "text-purple-600 bg-purple-500/10 border-purple-500/20",
                        secret: "text-amber-600 bg-amber-500/10 border-amber-500/20"
                      }

                      return (
                        <tr key={v.id} className="hover:bg-muted/10 transition-colors group/row">
                          {/* Key */}
                          <td className="px-4 py-3.5 font-mono font-bold text-foreground">
                            <div className="flex items-center gap-2">
                              <span>{v.key}</span>
                              <button
                                onClick={() => handleCopyValue(v.id, v.key)}
                                className="opacity-0 group-hover/row:opacity-100 p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-all cursor-pointer"
                                title="Copy variable key name"
                              >
                                {copiedId === v.id ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                              </button>
                            </div>
                          </td>
                          
                          {/* Type Badge */}
                          <td className="px-4 py-3.5">
                            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold border capitalize ${badgeColors[v.type]}`}>
                              {isSecret && <Lock className="size-2.5 mr-1 text-amber-500" />}
                              {v.type}
                            </span>
                          </td>
                          
                          {/* Value */}
                          <td className="px-4 py-3.5 font-mono max-w-[200px] truncate text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <span className="truncate">{displayValue}</span>
                              <div className="flex items-center shrink-0">
                                {isSecret && (
                                  <button
                                    onClick={() => handleToggleSecret(v.id)}
                                    className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                                    title={v.isSecretVisible ? "Hide password secret value" : "Show password secret value"}
                                  >
                                    {v.isSecretVisible ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                                  </button>
                                )}
                                <button
                                  onClick={() => handleCopyValue(v.id + "-val", v.value)}
                                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                                  title="Copy variable value"
                                >
                                  {copiedId === v.id + "-val" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                                </button>
                              </div>
                            </div>
                          </td>
                          
                          {/* Description */}
                          <td className="px-4 py-3.5 text-muted-foreground max-w-xs truncate leading-relaxed">
                            {v.description || <span className="text-muted-foreground/30 italic">No description</span>}
                          </td>
                          
                          {/* Actions */}
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleEditClick(v)}
                                className="p-1.5 rounded-lg border border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                title="Edit variable settings"
                              >
                                <Edit3 className="size-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(v.id)}
                                className="p-1.5 rounded-lg border border-border/80 hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                                title="Delete variable"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Braces className="size-8 opacity-30" />
                          <p className="font-semibold text-xs text-foreground">No variables match search criteria.</p>
                          <p className="text-[10px]">Create variables or clear active search filter to restore values.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Form Panel (Slides open alongside the list) */}
        {isFormOpen && (
          <div className="rounded-xl border border-border/80 bg-card shadow-xl p-5 space-y-4 animate-in slide-in-from-right-10 duration-200">
            {/* Form Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-foreground">
                  {editingVariable ? "Edit Variable" : "Create Variable"}
                </h3>
                <p className="text-[10px] text-muted-foreground">
                  {editingVariable ? "Modify properties for variable settings" : "Inject a new parameter value"}
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Key Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                  <span>Variable Key Name</span>
                  <span className="text-[9px] text-muted-foreground uppercase font-mono">UPPERCASE_ONLY</span>
                </label>
                <input
                  required
                  value={formKey}
                  onChange={(e) => setFormKey(e.target.value.toUpperCase().replace(/[^a-zA-Z0-9_]/g, "_"))}
                  placeholder="E.g. SERVER_ENDPOINT"
                  className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground font-mono placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
              </div>

              {/* Type Select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Variable Type</label>
                <Combobox
                  value={formType}
                  onValueChange={setFormType}
                  options={[
                    { value: "string", label: "String (Text value)" },
                    { value: "number", label: "Number (Integer/Float)" },
                    { value: "boolean", label: "Boolean (true/false)" },
                    { value: "secret", label: "Secret (Encrypted password)" }
                  ]}
                  placeholder="Select Type"
                  widthClassName="w-[280px]"
                />
              </div>

              {/* Value Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Value</label>
                {formType === "secret" ? (
                  <input
                    required
                    type="password"
                    value={formValue}
                    onChange={(e) => setFormValue(e.target.value)}
                    placeholder="Enter encrypted value"
                    className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                ) : formType === "boolean" ? (
                  <select
                    value={formValue}
                    onChange={(e) => setFormValue(e.target.value)}
                    className="w-full h-8 rounded-lg border border-border/80 bg-background px-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all cursor-pointer"
                  >
                    <option value="">-- Choose status --</option>
                    <option value="true">true</option>
                    <option value="false">false</option>
                  </select>
                ) : (
                  <input
                    required
                    value={formValue}
                    onChange={(e) => setFormValue(e.target.value)}
                    placeholder={formType === "number" ? "E.g. 3600" : "Enter variable value"}
                    className="w-full h-8 rounded-lg border border-border/80 bg-muted/20 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                )}
              </div>

              {/* Description Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Description (Optional)</label>
                <textarea
                  value={formDesc}
                  rows={3}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Describe what this constant is used for..."
                  className="w-full rounded-lg border border-border/80 bg-muted/20 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all leading-relaxed"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  className="flex-1 h-8 text-xs font-semibold cursor-pointer"
                >
                  {editingVariable ? "Save Changes" : "Create"}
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
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
