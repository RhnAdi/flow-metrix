import type { Metadata } from "next"
import { VariablesClient } from "./variables-client"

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
    title: `${workflowName} Variables — Flow Metrix`,
    description: `Configure, manage, and inspect environment variables and secrets for the "${workflowName}" workflow on Flow Metrix.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <VariablesClient workflowId={id} />
}
