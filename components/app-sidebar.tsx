"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  LayoutDashboard,
  BarChart3,
  Layers,
  BookOpen,
  Workflow,
  Plus,
  Search,
  Network,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { SidebarUsage } from "@/components/sidebar-usage"
import { Button } from "@/components/ui/button"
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

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname() || ""

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="gap-4 px-4 py-4 group-data-[state=collapsed]:px-2">
        {/* Flow Metrix branding logo */}
        <div className="flex items-center gap-2.5 group-data-[state=collapsed]:gap-0">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-sans font-bold shadow-md shadow-primary/20 shrink-0">
            <Network className="size-4.5" />
          </div>
          <div className="flex flex-col group-data-[state=collapsed]:hidden">
            <span className="font-semibold text-sm leading-tight text-foreground tracking-tight">Flow Metrix</span>
            <span className="text-[9px] text-muted-foreground font-sans">Workflow Automation</span>
          </div>
        </div>

        {/* Search Box */}
        <div className="relative w-full group-data-[state=collapsed]:hidden">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search workflows..."
            className="pl-8 h-8 text-xs bg-muted/40 border-border/80 focus-visible:bg-background transition-colors rounded-lg bg-white"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Group 1: Overview */}
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/dashboard" || pathname === "/"}>
                  <Link href="/dashboard">
                    <LayoutDashboard className="size-4" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/analytics")}>
                  <Link href="/analytics">
                    <BarChart3 className="size-4" />
                    <span>Analytics</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/templates")}>
                  <Link href="/templates">
                    <Layers className="size-4" />
                    <span>Templates</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/tutorials")}>
                  <Link href="/tutorials">
                    <BookOpen className="size-4" />
                    <span>Tutorials</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group 2: Workspaces / Project List */}
        <SidebarGroup className="group-data-[state=collapsed]:border-t group-data-[state=collapsed]:border-border group-data-[state=collapsed]:pt-2 group-data-[state=collapsed]:mt-2">
          <SidebarGroupLabel className="flex justify-between items-center pr-0 group-data-[state=collapsed]:hidden">
            <span>Workspace</span>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspaceWorkflows.map((flow) => (
                <SidebarMenuItem key={flow.id}>
                  <SidebarMenuButton asChild isActive={pathname.includes(flow.url)}>
                    <Link
                      href={flow.url}
                      className="flex items-center justify-between w-full group-data-[state=collapsed]:justify-center"
                    >
                      <div className="flex items-center gap-2 truncate group-data-[state=collapsed]:gap-0 group-data-[state=collapsed]:justify-center">
                        <span className="text-sm shrink-0 select-none" role="img" aria-label="emoji">
                          {flow.emoji || "⚡"}
                        </span>
                        <span className="truncate group-data-[state=collapsed]:hidden">{flow.name}</span>
                      </div>
                      <span
                        className={`flex h-1.5 w-1.5 rounded-full shrink-0 group-data-[state=collapsed]:hidden ${flow.isActive ? "bg-emerald-500" : "bg-zinc-300"
                          }`}
                      />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 group-data-[state=collapsed]:hidden border-t border-border/50">
        <SidebarUsage />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
