import type { Metadata } from "next"
import { CredentialsClient } from "./credentials-client"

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
    title: `${workflowName} Credentials — Flow Metrix`,
    description: `Manage connected accounts, API keys, and authorization secrets for the "${workflowName}" workflow.`,
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <CredentialsClient workflowId={id} />
}
