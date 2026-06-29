import type { Metadata } from "next"
import { SettingsClient } from "./settings-client"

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
    title: `${workflowName} Settings — Flow Metrix`,
    description: `Configure execution parameters, error recovery behaviors, concurrency limits, and general metadata for the "${workflowName}" workflow.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <SettingsClient workflowId={id} />
}
