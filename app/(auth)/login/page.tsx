import type { Metadata } from "next"
import { Network } from "lucide-react"
import { LoginForm } from "./login-form"

export const metadata: Metadata = {
  title: "Login — Flow Metrix",
  description: "Sign in to your Flow Metrix account to manage and automate your workflows.",
}

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* ── Left Panel: Branding ───────────────────────────────────────────── */}
      <div className="relative hidden lg:flex flex-col bg-muted/30 border-r border-border/60 p-10 overflow-hidden">
        {/* Background decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal-400/8 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-2xl" />
        </div>

        {/* Grid dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center gap-2.5 z-10">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
            <Network className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-base text-foreground tracking-tight">Flow Metrix</span>
            <span className="text-[10px] text-muted-foreground font-medium">Workflow Automation</span>
          </div>
        </div>

        {/* Center content */}
        <div className="relative flex-1 flex flex-col justify-center z-10 max-w-sm">
          <blockquote className="space-y-4">
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="size-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-lg font-medium text-foreground leading-relaxed">
              "Flow Metrix transformed how our team handles automation. We went from manual data entry to fully automated pipelines in days, not months."
            </p>
            <footer className="space-y-0.5">
              <p className="text-sm font-semibold text-foreground">Sarah Chen</p>
              <p className="text-xs text-muted-foreground">Head of Operations, Nexus Labs</p>
            </footer>
          </blockquote>
        </div>

        {/* Bottom stats */}
        <div className="relative z-10 flex items-center gap-8 pt-6 border-t border-border/40">
          {[
            { value: "50K+", label: "Active Workflows" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "2M+", label: "Executions / day" },
          ].map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel: Form ──────────────────────────────────────────────── */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 gap-6">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 self-start">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Network className="size-4" />
          </div>
          <span className="font-bold text-sm text-foreground">Flow Metrix</span>
        </div>

        {/* Header */}
        <div className="w-full max-w-sm space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Enter your credentials to access your workspace
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  )
}
