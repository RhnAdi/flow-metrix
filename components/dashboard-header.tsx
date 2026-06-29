"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Sun, Moon, Bell, Play, Globe, UserPlus, X, Plus } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { NavUserHeader } from "@/components/nav-user"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock user data
const userData = {
  name: "shadcn",
  email: "m@example.com",
  avatar: "/avatars/shadcn.jpg",
}

// Mock workflow notifications
const mockNotifications = [
  { id: 1, title: "Execution Success", desc: "Lead Enrichment Flow finished successfully.", time: "2 min ago", type: "success" },
  { id: 2, title: "Trigger Warning", desc: "Data Triggers detected unauthorized webhook call.", time: "1 hour ago", type: "warning" },
  { id: 3, title: "System Alert", desc: "Stripe Invoice Sync database connection reset.", time: "5 hours ago", type: "error" },
]

export function NotificationsHeader() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors shrink-0 cursor-pointer"
          title="Notifications"
        >
          <Bell className="size-4" />
          {/* Notification Ping Badge */}
          <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="font-semibold text-xs py-2 px-3 text-foreground flex items-center justify-between">
          <span>Notifications</span>
          <span className="text-[10px] font-normal text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full font-mono">
            3 Unread
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-64 overflow-y-auto py-1">
          {mockNotifications.map((notif) => (
            <DropdownMenuItem
              key={notif.id}
              className="px-3 py-2.5 cursor-pointer hover:bg-muted/50 focus:bg-muted/50 transition-colors flex flex-col items-start gap-1"
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      notif.type === "success"
                        ? "bg-emerald-500 animate-pulse"
                        : notif.type === "warning"
                        ? "bg-amber-500"
                        : "bg-destructive"
                    }`}
                  />
                  {notif.title}
                </span>
                <span className="text-[9px] text-muted-foreground font-mono">{notif.time}</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-normal line-clamp-2">
                {notif.desc}
              </p>
            </DropdownMenuItem>
          ))}
        </div>
        <DropdownMenuSeparator />
        <div className="p-1.5 text-center">
          <Button variant="ghost" className="w-full text-[10px] h-7 font-semibold text-muted-foreground hover:text-foreground cursor-pointer">
            Mark all as read
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ThemeToggleHeader() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg shrink-0" disabled>
        <Sun className="size-4 animate-pulse text-muted-foreground" />
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors shrink-0 cursor-pointer"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
    >
      {isDark ? (
        <Moon className="size-4 text-violet-400 fill-violet-400/20" />
      ) : (
        <Sun className="size-4 text-amber-500 fill-amber-500/20" />
      )}
    </Button>
  )
}

export function DashboardHeader() {
  const pathname = usePathname() || ""
  const isWorkflowDetail = pathname.includes("/workflow/")
  
  const [teamMembers, setTeamMembers] = React.useState<Array<{ name: string; email: string; avatar?: string }>>([])
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [inviteEmail, setInviteEmail] = React.useState("")
  const [inviteName, setInviteName] = React.useState("")

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteEmail || !inviteName) return
    
    setTeamMembers(prev => [
      ...prev,
      {
        name: inviteName,
        email: inviteEmail,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(inviteName)}`
      }
    ])
    
    setInviteName("")
    setInviteEmail("")
    setIsModalOpen(false)
  }

  // Split URL paths
  const paths = pathname.split("/").filter(Boolean)
  
  // Format slug text to Title Case (e.g., 'customer-onboarding' -> 'Customer Onboarding')
  const formatName = (str: string) => {
    return str
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b border-border/60 bg-background/50 backdrop-blur-md sticky top-0 z-50 px-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground transition-colors" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto bg-border/80"
          />
          <Breadcrumb>
            <BreadcrumbList>
              {/* Base flow metrix root breadcrumb item */}
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard" className="transition-colors hover:text-foreground font-medium text-xs">
                    Flow Metrix
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              {paths.map((path, index) => {
                const isLast = index === paths.length - 1
                const url = `/${paths.slice(0, index + 1).join("/")}`
                
                // Skip the raw 'workflow' text folder in breadcrumbs for clean aesthetics
                if (path === "workflow") return null

                return (
                  <React.Fragment key={path}>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      {isLast ? (
                        <BreadcrumbPage className="font-semibold text-foreground text-xs truncate max-w-[200px]">
                          {formatName(path)}
                        </BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link href={url} className="transition-colors hover:text-foreground text-xs truncate max-w-[200px]">
                            {formatName(path)}
                          </Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                  </React.Fragment>
                )
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Action buttons on the right side of the header */}
        <div className="flex items-center gap-2">
          {isWorkflowDetail && (
            <>
              {/* Team / Invite Section */}
              <div className="flex items-center gap-1.5 mr-1">
                {teamMembers.length === 0 ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsModalOpen(true)}
                    className="h-8 gap-1.5 rounded-lg border-dashed text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors cursor-pointer text-xs"
                  >
                    <UserPlus className="size-3.5" />
                    <span className="hidden md:inline">Invite Team</span>
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    {/* Avatar Group */}
                    <div className="flex -space-x-2 overflow-hidden">
                      {teamMembers.map((member, i) => (
                        <div
                          key={i}
                          className="inline-block h-7 w-7 rounded-full ring-2 ring-background overflow-hidden cursor-pointer"
                          title={`${member.name} (${member.email})`}
                          onClick={() => setIsModalOpen(true)}
                        >
                          <Avatar className="h-full w-full">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback className="text-[9px] font-bold bg-muted text-foreground flex items-center justify-center h-full w-full">
                              {member.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      ))}
                    </div>

                    {/* Add Team Member Plus button */}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsModalOpen(true)}
                      className="h-7 w-7 rounded-full text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      title="Invite Team Member"
                    >
                      <Plus className="size-3" />
                    </Button>
                  </div>
                )}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="border-border text-foreground hover:bg-muted font-semibold flex items-center justify-center gap-1.5 h-8 rounded-lg cursor-pointer px-3 shrink-0 mr-1 transition-colors"
              >
                <Play className="size-3.5 text-emerald-600 fill-emerald-600/10" />
                <span className="text-xs hidden sm:inline">Execute</span>
              </Button>
              <Button
                variant="default"
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-primary/10 h-8 rounded-lg cursor-pointer px-3 shrink-0 mr-1"
              >
                <Globe className="size-3.5" />
                <span className="text-xs hidden sm:inline">Publish</span>
              </Button>
            </>
          )}
          <NotificationsHeader />
          <ThemeToggleHeader />
          <NavUserHeader user={userData} />
        </div>
      </header>

      {/* Custom Modal for Invite Team */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity" 
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Modal Container */}
          <div className="relative w-full max-w-md p-6 bg-card border border-border/80 rounded-2xl shadow-xl z-10 transition-all duration-300">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-foreground font-sans">Invite Team Members</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Collaborate on your Flow Metrix workflows by adding members to your workspace.
                </p>
              </div>

              <form onSubmit={handleInvite} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-muted-foreground font-sans">FULL NAME</label>
                  <Input
                    required
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="h-9 text-xs bg-muted/20 border-border/80 focus-visible:bg-background transition-colors rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-muted-foreground font-sans">EMAIL ADDRESS</label>
                  <Input
                    required
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="e.g. jane@company.com"
                    className="h-9 text-xs bg-muted/20 border-border/80 focus-visible:bg-background transition-colors rounded-lg"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsModalOpen(false)}
                    className="text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs cursor-pointer px-4 rounded-lg shadow-md shadow-primary/10"
                  >
                    Send Invitation
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
