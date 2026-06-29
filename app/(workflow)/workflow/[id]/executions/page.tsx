import type { Metadata } from "next"
import { ExecutionsClient } from "./executions-client"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params

  const workflowName = id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return {
    title: `${workflowName} Execution History — Flow Metrix`,
    description: `Inspect recent runs, duration, nodes step trace, and diagnostic logs for the "${workflowName}" workflow on Flow Metrix.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <ExecutionsClient workflowId={id} />
}
