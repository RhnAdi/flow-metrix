import type { Metadata } from "next"
import { TriggersClient } from "./triggers-client"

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
    title: `${workflowName} Data Triggers — Flow Metrix`,
    description: `Configure, test, and copy live webhook endpoints, crons, or forms for the "${workflowName}" workflow.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <TriggersClient workflowId={id} />
}
