"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { RiArrowRightSLine } from "@remixicon/react"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <SidebarMenuButton tooltip="Toggle Theme">
        <Sun className="size-4 animate-pulse text-muted-foreground" />
        <span className="group-data-[state=collapsed]:hidden">Toggle Theme</span>
      </SidebarMenuButton>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <SidebarMenuButton 
      tooltip={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="text-sidebar-foreground/80 hover:text-sidebar-foreground transition-colors"
    >
      {isDark ? (
        <Moon className="size-4 text-violet-400 fill-violet-400/20" />
      ) : (
        <Sun className="size-4 text-amber-500 fill-amber-500/20" />
      )}
      <span className="group-data-[state=collapsed]:hidden flex items-center justify-between w-full font-medium">
        <span>Toggle Theme</span>
        <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-sans uppercase">
          {theme === "system" ? "System" : isDark ? "Dark" : "Light"}
        </span>
      </span>
    </SidebarMenuButton>
  )
}

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip={item.title}>
                  {item.icon}
                  <span>{item.title}</span>
                  <RiArrowRightSLine className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton asChild>
                        <a href={subItem.url}>
                          <span>{subItem.title}</span>
                        </a>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}

        {/* Theme Toggle Button */}
        <SidebarMenuItem className="mt-2 pt-2 border-t border-sidebar-border group-data-[state=collapsed]:mt-1 group-data-[state=collapsed]:pt-0 group-data-[state=collapsed]:border-t-0">
          <ThemeToggle />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
