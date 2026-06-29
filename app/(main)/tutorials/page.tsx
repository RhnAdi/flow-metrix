import type { Metadata } from "next"
import { TutorialsClient } from "./tutorials-client"

export const metadata: Metadata = {
  title: "Tutorials — Flow Metrix",
  description: "Step-by-step guides and video tutorials to help you build, automate, and scale your workflows on Flow Metrix.",
}

export default function Page() {
  return <TutorialsClient />
}
