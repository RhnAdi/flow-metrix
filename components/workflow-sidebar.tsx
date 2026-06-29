"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  Workflow,
  Plus,
  Play,
  History,
  Settings2,
  ArrowLeft,
  FileJson,
  KeyRound,
  Database,
  Network,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SidebarUsage } from "@/components/sidebar-usage"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

// Mock project workflows
const workspaceWorkflows = [
  { id: "lead-enrichment", name: "Lead Enrichment Flow", url: "/workflow/lead-enrichment", isActive: true, emoji: "🚀" },
  { id: "customer-onboarding", name: "Customer Onboarding Route", url: "/workflow/customer-onboarding", isActive: true, emoji: "🤝" },
  { id: "slack-notifications", name: "Slack Notification Router", url: "/workflow/slack-notifications", isActive: false, emoji: "💬" },
  { id: "invoice-sync", name: "Stripe Invoice Sync", url: "/workflow/invoice-sync", isActive: true, emoji: "💰" },
]

export function WorkflowSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname() || ""

  // Extract workflow ID from path
  const currentWorkflowId = pathname.split("/workflow/")[1]?.split("/")[0] || ""

  // Find current active workflow
  const activeWorkflow = workspaceWorkflows.find(w => w.id === currentWorkflowId) || {
    name: "Custom Workflow",
    isActive: true
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="gap-3.5 px-4 py-3 border-b border-border/50 group-data-[state=collapsed]:px-2">
        {/* Back to Dashboard Navigation */}
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group/back group-data-[state=collapsed]:p-2"
          >
            <ArrowLeft className="size-3.5 group-data-[state=collapsed]:size-4 transition-transform group-hover/back:-translate-x-0.5" />
            <span className="group-data-[state=collapsed]:hidden">Dashboard</span>
          </Link>
        </div>

        {/* Active Workflow Name & Status */}
        <div className="flex flex-col gap-1 pt-1 group-data-[state=collapsed]:hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground truncate max-w-[140px]" title={activeWorkflow.name}>
              {activeWorkflow.name}
            </span>
            <span
              className={`flex h-2 w-2 rounded-full shrink-0 ${activeWorkflow.isActive ? "bg-emerald-500 animate-pulse" : "bg-zinc-400"
                }`}
            />
          </div>
          <span className="text-[10px] font-medium text-muted-foreground">
            {activeWorkflow.isActive ? "Active / Auto" : "Inactive / Draft"}
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="py-2">
        {/* Group 1: Workflow Editor */}
        <SidebarGroup>
          <SidebarGroupLabel>Workflow Editor</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/canvas") || pathname.endsWith(currentWorkflowId)}>
                  <Link href={`/workflow/${currentWorkflowId}`}>
                    <Network className="size-4" />
                    <span>Workflow Canvas</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/variables")}>
                  <Link href={`/workflow/${currentWorkflowId}/variables`}>
                    <FileJson className="size-4" />
                    <span>Variables & Env</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/credentials")}>
                  <Link href={`/workflow/${currentWorkflowId}/credentials`}>
                    <KeyRound className="size-4" />
                    <span>Credentials</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 2: Executions */}
        <SidebarGroup className="group-data-[state=collapsed]:border-t group-data-[state=collapsed]:border-border group-data-[state=collapsed]:pt-2 group-data-[state=collapsed]:mt-2">
          <SidebarGroupLabel>Runs & Logs</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/executions")}>
                  <Link href={`/workflow/${currentWorkflowId}/executions`}>
                    <History className="size-4" />
                    <span>Execution History</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/triggers")}>
                  <Link href={`/workflow/${currentWorkflowId}/triggers`}>
                    <Database className="size-4" />
                    <span>Data Triggers</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 3: Settings */}
        <SidebarGroup className="group-data-[state=collapsed]:border-t group-data-[state=collapsed]:border-border group-data-[state=collapsed]:pt-2 group-data-[state=collapsed]:mt-2">
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.endsWith("/settings")}>
                  <Link href={`/workflow/${currentWorkflowId}/settings`}>
                    <Settings2 className="size-4" />
                    <span>Workflow Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer controls for Workflow */}
      <SidebarFooter className="p-4 group-data-[state=collapsed]:hidden border-t border-border/50">
        <SidebarUsage />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
