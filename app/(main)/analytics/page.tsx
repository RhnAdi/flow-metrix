import type { Metadata } from "next"
import { AnalyticsClient } from "./analytics-client"

export const metadata: Metadata = {
  title: "Analytics — Flow Metrix",
  description: "Monitor workspace-wide execution statistics, usage metrics, concurrency latency, and error counts on Flow Metrix.",
}

export default function Page() {
  return <AnalyticsClient />
}
