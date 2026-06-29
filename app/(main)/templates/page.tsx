import type { Metadata } from "next"
import { TemplatesClient } from "./templates-client"

export const metadata: Metadata = {
  title: "Templates — Flow Metrix",
  description: "Browse and clone pre-built workflow automation templates for common integrations on Flow Metrix.",
}

export default function Page() {
  return <TemplatesClient />
}
