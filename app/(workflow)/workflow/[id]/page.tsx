import type { Metadata } from "next"
import { ReactFlowProvider } from "@xyflow/react"
import { WorkflowCanvas } from "./workflow-canvas"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params

  // Format the workflow ID slug to a readable name
  const workflowName = id
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return {
    title: `${workflowName} — Flow Metrix`,
    description: `Design, configure, and automate the "${workflowName}" workflow using Flow Metrix's visual drag-and-drop canvas with nodes, triggers, and integrations.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return (
    <ReactFlowProvider>
      <WorkflowCanvas id={id} />
    </ReactFlowProvider>
  )
}
