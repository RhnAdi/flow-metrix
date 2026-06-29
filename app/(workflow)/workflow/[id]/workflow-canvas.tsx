"use client"

import { useState, useCallback, useRef } from "react"
import { useTheme } from "next-themes"
import { Plus, Zap, Play, GitBranch, X, Settings2, Webhook, Mail, Database, Globe, Clock, Check, ChevronsUpDown } from "lucide-react"
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  Background,
  Controls,
  Panel,
  useReactFlow,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { nodeTypes } from "./custom-nodes"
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
  SiFirebase,
  SiGoogleforms,
  SiTypeform
} from "react-icons/si"
import { FiFileText } from "react-icons/fi"

const initialNodes: Node[] = [
  {
    id: "trigger-1",
    type: "trigger",
    position: { x: 95, y: 40 },
    data: {
      label: "Webhook Received",
      description: "Listens for incoming POST requests",
      icon: "webhook",
      service: "webhook",
      webhookResponse: '{\n  "email": "john@company.com",\n  "name": "John Doe",\n  "status": "active"\n}'
    },
  },
  {
    id: "condition-1",
    type: "condition",
    position: { x: 100, y: 200 },
    data: {
      label: "Has Valid Email?",
      description: "Checks if email field is present",
      conditionField: "email",
      conditionOperator: "exists",
      conditionValue: ""
    },
  },
  {
    id: "action-1",
    type: "action",
    position: { x: 10, y: 390 },
    data: { label: "Send Welcome Email", description: "Via SendGrid SMTP integration", icon: "mail" },
  },
  {
    id: "action-2",
    type: "action",
    position: { x: 220, y: 390 },
    data: { label: "Log to Database", description: "Saves record to Postgres", icon: "database" },
  },
]

const initialEdges: Edge[] = [
  { id: "e1", source: "trigger-1", target: "condition-1", animated: true },
  { id: "e2", source: "condition-1", sourceHandle: "true", target: "action-1" },
  { id: "e3", source: "condition-1", sourceHandle: "false", target: "action-2" },
]

export function WorkflowCanvas({ id }: { id: string }) {
  const { resolvedTheme } = useTheme()
  const colorMode = resolvedTheme === "dark" ? "dark" : "light"
  const { screenToFlowPosition } = useReactFlow()

  const [nodes, setNodes] = useState<Node[]>(initialNodes)
  const [edges, setEdges] = useState<Edge[]>(initialEdges)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const nodeIdRef = useRef(100)

  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  )

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) => addEdge(connection, eds)),
    []
  )

  const proOptions = { hideAttribution: true }

  const addNode = useCallback((type: "trigger" | "action" | "condition") => {
    nodeIdRef.current += 1
    const newId = `${type}-${nodeIdRef.current}`
    // Place the new node roughly at the center-top of the visible canvas
    const position = screenToFlowPosition({ x: 300, y: 200 })
    const newNode: Node = {
      id: newId,
      type,
      position,
      data: {
        label: type === "trigger" ? "New Trigger" : type === "action" ? "New Action" : "New Condition",
        description: type === "trigger" ? "Listens for incoming POST requests" : "Click to configure",
        icon: type === "trigger" ? "webhook" : type === "action" ? "play" : undefined,
        service: type === "trigger" ? "webhook" : undefined,
        webhookResponse: type === "trigger" ? '{\n  "email": "user@example.com"\n}' : undefined,
        conditionField: type === "condition" ? "" : undefined,
        conditionOperator: type === "condition" ? "equals" : undefined,
        conditionValue: type === "condition" ? "" : undefined,
      },
    }
    setNodes((nds) => [...nds, newNode])
    setIsPanelOpen(false)
  }, [screenToFlowPosition])

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  return (
    <div className="flex flex-1 flex-col gap-4 bg-muted/20 h-full">
      {/* Canvas wrapper must be relative so drawer is contained inside it */}
      <div className="relative flex-1 overflow-hidden border border-border/80 bg-card shadow-sm" style={{ height: "100%" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={() => setSelectedNode(null)}
          nodeTypes={nodeTypes}
          colorMode={colorMode}
          fitView
          proOptions={proOptions}
        >
          <Background />
          <Controls className="rounded overflow-hidden shadow-md" />

          {/* ── Add Node Panel (top-left absolute) ── */}
          <Panel position="top-left" className="m-3">
            <div className="relative">
              {/* + Toggle Button */}
              <button
                onClick={() => setIsPanelOpen((v) => !v)}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90 transition-colors cursor-pointer"
                title="Add Node"
              >
                {isPanelOpen ? <X className="size-4" /> : <Plus className="size-4" />}
              </button>

              {/* Node Picker Dropdown */}
              {isPanelOpen && (
                <div className="absolute top-10 left-0 z-50 min-w-[180px] rounded-xl border border-border/80 bg-card shadow-xl p-2 flex flex-col gap-1">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground px-2 pt-1 pb-0.5">Add Node</p>

                  <button
                    onClick={() => addNode("trigger")}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-teal-500/10 transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-500 text-white shrink-0">
                      <Zap className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">Trigger</p>
                      <p className="text-[9px] text-muted-foreground">Starts the workflow</p>
                    </div>
                  </button>

                  <button
                    onClick={() => addNode("action")}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-primary/10 transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground shrink-0">
                      <Play className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">Action</p>
                      <p className="text-[9px] text-muted-foreground">Performs a task</p>
                    </div>
                  </button>

                  <button
                    onClick={() => addNode("condition")}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-amber-500/10 transition-colors cursor-pointer text-left group"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500 text-white shrink-0">
                      <GitBranch className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Condition</p>
                      <p className="text-[9px] text-muted-foreground">Branches the flow</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </Panel>
        </ReactFlow>

        {/* ── Node Detail Drawer (absolute, slides from right, inside canvas) ── */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-card border-l border-border/80 shadow-2xl z-40 flex flex-col transition-transform duration-300 ease-in-out ${selectedNode ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {selectedNode && (() => {
            const activeNode = nodes.find((n) => n.id === selectedNode.id) || selectedNode
            const d = activeNode.data as {
              label?: string
              description?: string
              icon?: string
              service?: "webhook" | "cron" | "form"
              webhookResponse?: string
              cronExpression?: string
              formFields?: string
              formType?: "basic" | "integration"
              formIntegrationProvider?: string
              conditionField?: string
              conditionOperator?: string
              conditionValue?: string
              actionService?: string
              actionWhatsappPhone?: string
              actionWhatsappMessage?: string
              actionSlackChannel?: string
              actionSlackMessage?: string
              actionDiscordUrl?: string
              actionDiscordEmbed?: string
              actionTelegramChatId?: string
              actionTelegramMessage?: string
              actionOpenaiModel?: string
              actionOpenaiPrompt?: string
              actionGeminiModel?: string
              actionGeminiPrompt?: string
              actionSheetId?: string
              actionSheetOperation?: string
              actionPostgresQuery?: string
              actionFirebaseCollection?: string
            }
            const typeColors: Record<string, { accent: string; bg: string; icon: React.ReactNode }> = {
              trigger: { accent: "text-teal-500", bg: "bg-teal-500", icon: <Webhook className="size-4" /> },
              action: { accent: "text-primary", bg: "bg-primary", icon: <Play className="size-4" /> },
              condition: { accent: "text-amber-500", bg: "bg-amber-500", icon: <GitBranch className="size-4" /> },
            }
            const style = typeColors[selectedNode.type ?? "action"] ?? typeColors.action

            return (
              <>
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-border/60">
                  <div className="flex items-center gap-2.5">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${style.bg} text-white shrink-0`}>
                      {style.icon}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-foreground capitalize">{selectedNode.type} Node</p>
                      <p className={`text-[10px] font-semibold ${style.accent}`}>ID: {selectedNode.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                {/* Drawer Body */}
                <div className="flex-1 overflow-y-auto px-4 space-y-2">
                  {/* Label */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Label</label>
                    <input
                      value={d.label ?? ""}
                      onChange={(e) => {
                        setNodes((nds) =>
                          nds.map((n) =>
                            n.id === selectedNode.id
                              ? { ...n, data: { ...n.data, label: e.target.value } }
                              : n
                          )
                        )
                      }}
                      className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                    <textarea
                      value={d.description ?? ""}
                      rows={2}
                      onChange={(e) => {
                        setNodes((nds) =>
                          nds.map((n) =>
                            n.id === selectedNode.id
                              ? { ...n, data: { ...n.data, description: e.target.value } }
                              : n
                          )
                        )
                      }}
                      className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all leading-relaxed"
                    />
                  </div>

                  {/* Trigger Configs */}
                  {selectedNode.type === "trigger" && (
                    <div className="space-y-4 border-t border-border/40 pt-0">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Trigger Service</label>
                        <Combobox
                          value={d.service ?? "webhook"}
                          onValueChange={(val) => {
                            const serviceVal = val as "webhook" | "cron" | "form"
                            setNodes((nds) =>
                              nds.map((n) =>
                                n.id === selectedNode.id
                                  ? {
                                    ...n,
                                    data: {
                                      ...n.data,
                                      service: serviceVal,
                                      description: serviceVal === "webhook"
                                        ? "Listens for incoming POST requests"
                                        : serviceVal === "cron"
                                          ? "Runs on scheduled intervals"
                                          : "Triggers on form submission",
                                      icon: serviceVal === "webhook" ? "webhook" : serviceVal === "cron" ? "clock" : "zap"
                                    }
                                  }
                                  : n
                              )
                            )
                          }}
                          options={[
                            { value: "webhook", label: "Webhook" },
                            { value: "cron", label: "Schedule / Cron" },
                            { value: "form", label: "Form Submit" }
                          ]}
                          placeholder="Select trigger service..."
                          searchPlaceholder="Search service..."
                          emptyText="No service found."
                          widthClassName="w-[254px]"
                        />
                      </div>

                      {/* Webhook Fields */}
                      {(d.service ?? "webhook") === "webhook" && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                            <span>Response Payload (JSON)</span>
                            <span className="text-[9px] text-teal-500 font-mono font-bold">Flow Output</span>
                          </label>
                          <textarea
                            value={d.webhookResponse ?? ""}
                            rows={6}
                            onChange={(e) => {
                              const val = e.target.value
                              setNodes((nds) =>
                                nds.map((n) =>
                                  n.id === selectedNode.id
                                    ? { ...n, data: { ...n.data, webhookResponse: val } }
                                    : n
                                )
                              )
                            }}
                            placeholder='{\n  "email": "user@example.com"\n}'
                            className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs font-mono text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all leading-relaxed"
                          />
                        </div>
                      )}

                      {/* Cron Fields */}
                      {d.service === "cron" && (
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Cron Expression</label>
                          <input
                            value={d.cronExpression ?? ""}
                            onChange={(e) => {
                              const val = e.target.value
                              setNodes((nds) =>
                                nds.map((n) =>
                                  n.id === selectedNode.id
                                    ? { ...n, data: { ...n.data, cronExpression: val } }
                                    : n
                                )
                              )
                            }}
                            placeholder="*/5 * * * *"
                            className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                          />
                        </div>
                      )}

                      {/* Form Fields Tab Switcher */}
                      {d.service === "form" && (
                        <div className="space-y-3 border-t border-border/40 pt-3">
                          {/* Tab Navigation */}
                          <div className="flex rounded-lg bg-muted/60 p-0.5 border border-border/40">
                            <button
                              type="button"
                              onClick={() => {
                                setNodes((nds) =>
                                  nds.map((n) =>
                                    n.id === selectedNode.id
                                      ? { ...n, data: { ...n.data, formType: "basic" } }
                                      : n
                                  )
                                )
                              }}
                              className={`flex-1 text-[10px] font-semibold py-1 rounded-md transition-all cursor-pointer text-center ${(d.formType ?? "basic") === "basic"
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                              Basic Form
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setNodes((nds) =>
                                  nds.map((n) =>
                                    n.id === selectedNode.id
                                      ? { ...n, data: { ...n.data, formType: "integration" } }
                                      : n
                                  )
                                )
                              }}
                              className={`flex-1 text-[10px] font-semibold py-1 rounded-md transition-all cursor-pointer text-center ${d.formType === "integration"
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                              Integrations
                            </button>
                          </div>

                          {/* Tab Content 1: Basic Form */}
                          {(d.formType ?? "basic") === "basic" && (
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Form Fields (comma-separated)</label>
                              <input
                                value={d.formFields ?? ""}
                                onChange={(e) => {
                                  const val = e.target.value
                                  setNodes((nds) =>
                                    nds.map((n) =>
                                      n.id === selectedNode.id
                                        ? { ...n, data: { ...n.data, formFields: val } }
                                        : n
                                    )
                                  )
                                }}
                                placeholder="name, email, message"
                                className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                              />
                            </div>
                          )}

                          {/* Tab Content 2: Integrations */}
                          {d.formType === "integration" && (
                            <div className="space-y-3">
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select Provider</label>
                                <Combobox
                                  value={d.formIntegrationProvider ?? ""}
                                  onValueChange={(val) => {
                                    setNodes((nds) =>
                                      nds.map((n) =>
                                        n.id === selectedNode.id
                                          ? {
                                            ...n,
                                            data: {
                                              ...n.data,
                                              formIntegrationProvider: val,
                                              formFields: val === "google"
                                                ? "google_form_email, google_form_name, feedback"
                                                : val === "typeform"
                                                  ? "typeform_submit_date, typeform_user_id, rating"
                                                  : "jotform_username, jotform_email"
                                            }
                                          }
                                          : n
                                      )
                                    )
                                  }}
                                  options={[
                                    { value: "google", label: "Google Forms", icon: <SiGoogleforms className="size-3.5 text-[#7248B9] shrink-0" /> },
                                    { value: "typeform", label: "Typeform", icon: <SiTypeform className="size-3.5 text-foreground shrink-0" /> },
                                    { value: "jotform", label: "Jotform", icon: <FiFileText className="size-3.5 text-[#FA7600] shrink-0" /> }
                                  ]}
                                  placeholder="Select integration..."
                                  searchPlaceholder="Search provider..."
                                  emptyText="No provider found."
                                  widthClassName="w-[254px]"
                                />
                              </div>

                              {d.formIntegrationProvider && (() => {
                                const providerLogos: Record<string, React.ReactNode> = {
                                  google: <SiGoogleforms className="size-3.5 text-[#7248B9] shrink-0" />,
                                  typeform: <SiTypeform className="size-3.5 text-foreground shrink-0" />,
                                  jotform: <FiFileText className="size-3.5 text-[#FA7600] shrink-0" />
                                }
                                const providerNames: Record<string, string> = {
                                  google: "Google Forms",
                                  typeform: "Typeform",
                                  jotform: "Jotform"
                                }
                                return (
                                  <div className="rounded-lg bg-teal-500/5 dark:bg-teal-500/10 border border-teal-500/20 p-2.5 space-y-1.5">
                                    <p className="text-[10px] font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
                                      {providerLogos[d.formIntegrationProvider]}
                                      <span>Connected to {providerNames[d.formIntegrationProvider]}</span>
                                    </p>
                                    <p className="text-[9px] text-muted-foreground leading-normal">
                                      Fields imported: <span className="font-mono text-foreground font-semibold">{d.formFields}</span>
                                    </p>
                                  </div>
                                )
                              })()}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Action Configs */}
                  {selectedNode.type === "action" && (
                    <div className="space-y-4 border-t border-border/40 pt-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Action Service</label>
                        <Combobox
                          value={d.actionService ?? ""}
                          onValueChange={(val) => {
                            setNodes((nds) =>
                              nds.map((n) =>
                                n.id === selectedNode.id
                                  ? { 
                                      ...n, 
                                      data: { 
                                        ...n.data, 
                                        actionService: val,
                                        description: `Integrates with ${
                                          val === "google_sheet" ? "Google Sheets" : val === "postgres" ? "Postgres SQL" : val.toUpperCase()
                                        }`,
                                        icon: val === "google_sheet" ? "table" : val === "postgres" ? "database" : val === "whatsapp" ? "webhook" : val === "openai" ? "zap" : val === "slack" ? "mail" : "play"
                                      } 
                                    }
                                  : n
                              )
                            )
                          }}
                          options={[
                            // Communication group
                            { value: "whatsapp", label: "Whatsapp API", group: "Communication", icon: <SiWhatsapp className="size-3.5 text-[#25D366] shrink-0" /> },
                            { value: "slack", label: "Slack", group: "Communication", icon: <SiSlack className="size-3.5 text-[#4A154B] dark:text-[#E01E5A] shrink-0" /> },
                            { value: "discord", label: "Discord", group: "Communication", icon: <SiDiscord className="size-3.5 text-[#5865F2] shrink-0" /> },
                            { value: "telegram", label: "Telegram", group: "Communication", icon: <SiTelegram className="size-3.5 text-[#26A5E4] shrink-0" /> },
                            
                            // AI & LLM group
                            { value: "openai", label: "OpenAI", group: "AI & LLM", icon: <SiOpenai className="size-3.5 text-[#00A37F] shrink-0" /> },
                            { value: "gemini", label: "Gemini", group: "AI & LLM", icon: <SiGoogle className="size-3.5 text-[#4285F4] shrink-0" /> },

                            // Database & Storage group
                            { value: "google_sheet", label: "Google Sheets", group: "Database & Storage", icon: <SiGooglesheets className="size-3.5 text-[#34A853] shrink-0" /> },
                            { value: "postgres", label: "Postgres SQL", group: "Database & Storage", icon: <SiPostgresql className="size-3.5 text-[#4169E1] shrink-0" /> },
                            { value: "firebase", label: "Firebase", group: "Database & Storage", icon: <SiFirebase className="size-3.5 text-[#FFCA28] shrink-0" /> }
                          ]}
                          placeholder="Select action service..."
                          searchPlaceholder="Search service..."
                          emptyText="No service found."
                          widthClassName="w-[254px]"
                        />
                      </div>

                      {/* Whatsapp Form */}
                      {d.actionService === "whatsapp" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                            <input
                              value={d.actionWhatsappPhone ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionWhatsappPhone: val } } : n))
                              }}
                              placeholder="+628123456789"
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Message Text</label>
                            <textarea
                              value={d.actionWhatsappMessage ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionWhatsappMessage: val } } : n))
                              }}
                              placeholder="Hello! Welcome to Flow Metrix..."
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Slack Form */}
                      {d.actionService === "slack" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Channel Name</label>
                            <input
                              value={d.actionSlackChannel ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionSlackChannel: val } } : n))
                              }}
                              placeholder="#general"
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Message Text</label>
                            <textarea
                              value={d.actionSlackMessage ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionSlackMessage: val } } : n))
                              }}
                              placeholder="Slack notification template..."
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Discord Form */}
                      {d.actionService === "discord" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Webhook URL</label>
                            <input
                              value={d.actionDiscordUrl ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionDiscordUrl: val } } : n))
                              }}
                              placeholder="https://discord.com/api/webhooks/..."
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Embed Message JSON</label>
                            <textarea
                              value={d.actionDiscordEmbed ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionDiscordEmbed: val } } : n))
                              }}
                              placeholder='{\n  "title": "New Event"\n}'
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs font-mono text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Telegram Form */}
                      {d.actionService === "telegram" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Chat ID</label>
                            <input
                              value={d.actionTelegramChatId ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionTelegramChatId: val } } : n))
                              }}
                              placeholder="@channel or 12345678"
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Text Message</label>
                            <textarea
                              value={d.actionTelegramMessage ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionTelegramMessage: val } } : n))
                              }}
                              placeholder="Telegram alert template..."
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* OpenAI Form */}
                      {d.actionService === "openai" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">OpenAI Model</label>
                            <Combobox
                              value={d.actionOpenaiModel ?? "gpt-4o"}
                              onValueChange={(val) => {
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionOpenaiModel: val } } : n))
                              }}
                              options={[
                                { value: "gpt-4o", label: "gpt-4o (Recommended)" },
                                { value: "gpt-4-turbo", label: "gpt-4-turbo" },
                                { value: "gpt-3.5-turbo", label: "gpt-3.5-turbo" }
                              ]}
                              placeholder="Select model..."
                              widthClassName="w-[254px]"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">User Message Prompt</label>
                            <textarea
                              value={d.actionOpenaiPrompt ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionOpenaiPrompt: val } } : n))
                              }}
                              placeholder="Translate the lead details to French..."
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Gemini Form */}
                      {d.actionService === "gemini" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Gemini Model</label>
                            <Combobox
                              value={d.actionGeminiModel ?? "gemini-1.5-pro"}
                              onValueChange={(val) => {
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionGeminiModel: val } } : n))
                              }}
                              options={[
                                { value: "gemini-1.5-pro", label: "gemini-1.5-pro (High intelligence)" },
                                { value: "gemini-1.5-flash", label: "gemini-1.5-flash (Fast speed)" }
                              ]}
                              placeholder="Select model..."
                              widthClassName="w-[254px]"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Prompt</label>
                            <textarea
                              value={d.actionGeminiPrompt ?? ""}
                              rows={3}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionGeminiPrompt: val } } : n))
                              }}
                              placeholder="Summarize the support ticket..."
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Google Sheets Form */}
                      {d.actionService === "google_sheet" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Spreadsheet ID</label>
                            <input
                              value={d.actionSheetId ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionSheetId: val } } : n))
                              }}
                              placeholder="1aBcD...eFghIj"
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Operation</label>
                            <select
                              value={d.actionSheetOperation ?? "append"}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionSheetOperation: val } } : n))
                              }}
                              className="w-full h-8 rounded-lg border border-border/80 bg-background px-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all cursor-pointer"
                            >
                              <option value="append">Append Row</option>
                              <option value="update">Update Row</option>
                              <option value="read">Read Row</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Postgres Form */}
                      {d.actionService === "postgres" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">SQL Statement</label>
                            <textarea
                              value={d.actionPostgresQuery ?? ""}
                              rows={4}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionPostgresQuery: val } } : n))
                              }}
                              placeholder="INSERT INTO users (email, name) VALUES ($1, $2)"
                              className="w-full rounded-lg border border-border/80 bg-muted/30 px-3 py-2 text-xs font-mono text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all leading-relaxed"
                            />
                          </div>
                        </div>
                      )}

                      {/* Firebase Form */}
                      {d.actionService === "firebase" && (
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Collection Path</label>
                            <input
                              value={d.actionFirebaseCollection ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) => nds.map((n) => n.id === selectedNode.id ? { ...n, data: { ...n.data, actionFirebaseCollection: val } } : n))
                              }}
                              placeholder="users/onboarding"
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Condition Config */}
                  {selectedNode.type === "condition" && (() => {
                    const triggerNode = nodes.find(n => n.type === "trigger")
                    const trigService = triggerNode?.data?.service ?? "webhook"
                    let fields: string[] = []
                    let parseError = false

                    if (trigService === "webhook") {
                      try {
                        const raw = (triggerNode?.data?.webhookResponse as string) || "{}"
                        const parsed = JSON.parse(raw)
                        fields = Object.keys(parsed)
                      } catch {
                        parseError = true
                      }
                    } else if (trigService === "form") {
                      const raw = (triggerNode?.data?.formFields as string) || ""
                      fields = raw.split(",").map(f => f.trim()).filter(Boolean)
                    }

                    return (
                      <div className="space-y-4 border-t border-border/40 pt-0">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Evaluate Field</label>
                          {parseError ? (
                            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-600 dark:text-amber-400">
                              ⚠️ Check response JSON in Trigger node to parse fields.
                            </div>
                          ) : fields.length > 0 ? (
                            <Combobox
                              value={d.conditionField ?? ""}
                              onValueChange={(val) => {
                                setNodes((nds) =>
                                  nds.map((n) =>
                                    n.id === selectedNode.id
                                      ? { ...n, data: { ...n.data, conditionField: val } }
                                      : n
                                  )
                                )
                              }}
                              options={fields.map((f) => ({ value: f, label: f }))}
                              placeholder="Choose field..."
                              searchPlaceholder="Search field..."
                              emptyText="No fields found."
                              widthClassName="w-[254px]"
                            />
                          ) : (
                            <div className="p-2.5 rounded-lg bg-muted/40 border border-border/60 text-[10px] text-muted-foreground">
                              No fields found. Set up Webhook Response or Form Fields in Trigger node first.
                            </div>
                          )}

                          {/* Fallback override */}
                          <input
                            value={d.conditionField ?? ""}
                            onChange={(e) => {
                              const val = e.target.value
                              setNodes((nds) =>
                                nds.map((n) =>
                                  n.id === selectedNode.id
                                    ? { ...n, data: { ...n.data, conditionField: val } }
                                    : n
                                )
                              )
                            }}
                            placeholder="Or enter custom field key"
                            className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all mt-1"
                          />
                        </div>

                        {/* Operator */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Operator</label>
                          <Combobox
                            value={d.conditionOperator ?? "equals"}
                            onValueChange={(val) => {
                              setNodes((nds) =>
                                nds.map((n) =>
                                  n.id === selectedNode.id
                                    ? { ...n, data: { ...n.data, conditionOperator: val } }
                                    : n
                                )
                              )
                            }}
                            options={[
                              { value: "equals", label: "Equals" },
                              { value: "contains", label: "Contains" },
                              { value: "exists", label: "Exists" },
                              { value: "is_empty", label: "Is Empty" }
                            ]}
                            placeholder="Select operator..."
                            searchPlaceholder="Search operator..."
                            emptyText="No operator found."
                            widthClassName="w-[254px]"
                          />
                        </div>

                        {/* Value */}
                        {d.conditionOperator !== "exists" && d.conditionOperator !== "is_empty" && (
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Value to Compare</label>
                            <input
                              value={d.conditionValue ?? ""}
                              onChange={(e) => {
                                const val = e.target.value
                                setNodes((nds) =>
                                  nds.map((n) =>
                                    n.id === selectedNode.id
                                      ? { ...n, data: { ...n.data, conditionValue: val } }
                                      : n
                                  )
                                )
                              }}
                              placeholder="Value..."
                              className="w-full h-8 rounded-lg border border-border/80 bg-muted/30 px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                            />
                          </div>
                        )}
                      </div>
                    )
                  })()}

                  {/* Node Info */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Node Info</label>
                    <div className="rounded-lg border border-border/60 bg-muted/20 divide-y divide-border/40">
                      {[
                        { key: "Type", value: selectedNode.type ?? "default" },
                        { key: "Position X", value: Math.round(selectedNode.position.x).toString() },
                        { key: "Position Y", value: Math.round(selectedNode.position.y).toString() },
                      ].map(({ key, value }) => (
                        <div key={key} className="flex items-center justify-between px-3 py-2">
                          <span className="text-[10px] text-muted-foreground">{key}</span>
                          <span className="text-[10px] font-mono font-semibold text-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Drawer Footer */}
                <div className="px-4 py-3 border-t border-border/60">
                  <button
                    onClick={() => {
                      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
                      setSelectedNode(null)
                    }}
                    className="w-full h-8 rounded-lg border border-destructive/40 text-destructive hover:bg-destructive/10 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Delete Node
                  </button>
                </div>
              </>
            )
          })()}
        </div>
      </div>
    </div>
  )
}
