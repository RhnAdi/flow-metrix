"use client"

import * as React from "react"
import Link from "next/link"
import { X } from "lucide-react"

export function SidebarUsage() {
  // Pay-as-you-go mock details
  const currentRuns = 74250
  const maxRuns = 100000
  const percentage = Math.round((currentRuns / maxRuns) * 100)
  
  const [isVisible, setIsVisible] = React.useState<boolean | null>(null)

  React.useEffect(() => {
    // Check localStorage on mount
    const dismissed = localStorage.getItem("dismiss-usage-info")
    setIsVisible(dismissed !== "true")
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem("dismiss-usage-info", "true")
  }

  // Prevent flash or mismatch during hydration
  if (isVisible === null || !isVisible) {
    return null
  }

  return (
    <div className="relative flex flex-col gap-2.5 px-3.5 py-3.5 bg-gradient-to-br from-teal-600 to-emerald-600 dark:from-teal-700 dark:to-emerald-800 rounded-xl border border-teal-500/20 shadow-md shadow-teal-600/10 group-data-[state=collapsed]:hidden transition-all duration-300 text-white">
      {/* Dismiss (Close) Button */}
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 text-teal-100/80 hover:text-white p-0.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
        title="Hide Usage info"
      >
        <X className="size-3.5" />
      </button>

      <div className="flex justify-between items-center text-[10px] font-mono tracking-wider pr-4">
        <span className="font-bold text-teal-100">RUNS USAGE</span>
        <span className="font-extrabold text-white text-xs">{percentage}%</span>
      </div>
      
      {/* Sleek Contrast Progress Bar */}
      <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
        <div 
          className="h-full bg-white rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] pt-1">
        <span className="text-teal-50/90 font-mono font-medium">
          {currentRuns.toLocaleString()} / {maxRuns.toLocaleString()}
        </span>
        <Link 
          href="/dashboard"
          className="text-white hover:text-teal-50 font-bold bg-white/15 hover:bg-white/25 px-2 py-0.5 rounded-md transition-colors"
        >
          Upgrade
        </Link>
      </div>
    </div>
  )
}
