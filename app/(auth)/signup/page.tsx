import type { Metadata } from "next"
import Link from "next/link"
import { Network, Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Create Account — Flow Metrix",
  description: "Sign up for a free Flow Metrix account and start building powerful workflow automations.",
}

const features = [
  "10 active workflows on free tier",
  "1,000 executions per month",
  "Webhook, cron & form triggers",
  "Integrations: Slack, OpenAI, Sheets & more",
]

export default function SignupPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* ── Left Panel: Branding ───────────────────────────────────────────── */}
      <div className="relative hidden lg:flex flex-col bg-muted/30 border-r border-border/60 p-10 overflow-hidden">
        {/* Background decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-10 -left-10 w-80 h-80 rounded-full bg-teal-400/8 blur-3xl" />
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
        <div className="relative flex-1 flex flex-col justify-center z-10 max-w-sm space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold text-foreground tracking-tight leading-tight">
              Automate everything.<br />
              <span className="text-primary">Ship faster.</span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Join thousands of engineers and operations teams building production-grade automation workflows — no code required.
            </p>
          </div>

          {/* Feature list */}
          <ul className="space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 border border-primary/25 shrink-0">
                  <Check className="size-2.5 text-primary" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {/* Plan badge */}
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 border border-primary/20 w-fit">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-foreground">Free forever — no credit card required</span>
          </div>
        </div>

        {/* Avatar stack */}
        <div className="relative z-10 flex items-center gap-3 pt-6 border-t border-border/40">
          <div className="flex -space-x-2">
            {["#4285F4", "#34A853", "#EA4335", "#FBBC05"].map((color, i) => (
              <div
                key={i}
                className="h-7 w-7 rounded-full border-2 border-background flex items-center justify-center text-[9px] font-bold text-white"
                style={{ backgroundColor: color }}
              >
                {["S", "M", "A", "K"][i]}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Join <span className="font-semibold text-foreground">12,000+</span> engineers already automating
          </p>
        </div>
      </div>

      {/* ── Right Panel: Form ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm space-y-6">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Network className="size-4" />
            </div>
            <span className="font-bold text-sm text-foreground">Flow Metrix</span>
          </div>

          {/* Header */}
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Create your account</h1>
            <p className="text-sm text-muted-foreground">
              Start automating in minutes — free forever
            </p>
          </div>

          {/* Social Signup Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 h-9 rounded-lg border border-border/80 bg-background hover:bg-muted/40 text-xs font-semibold text-foreground transition-all"
            >
              <svg className="size-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 h-9 rounded-lg border border-border/80 bg-background hover:bg-muted/40 text-xs font-semibold text-foreground transition-all"
            >
              <svg className="size-4 fill-foreground" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-border/60" />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              or sign up with email
            </span>
            <div className="flex-1 h-px bg-border/60" />
          </div>

          {/* Signup Form */}
          <form className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="signup-name" className="text-xs font-semibold text-foreground">
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Sarah Chen"
                className="w-full h-9 rounded-lg border border-border/80 bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="signup-email" className="text-xs font-semibold text-foreground">
                Work email
              </label>
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                className="w-full h-9 rounded-lg border border-border/80 bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="signup-password" className="text-xs font-semibold text-foreground">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                placeholder="Min. 8 characters"
                className="w-full h-9 rounded-lg border border-border/80 bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                id="signup-terms"
                type="checkbox"
                className="h-3.5 w-3.5 mt-0.5 rounded border-border accent-primary cursor-pointer shrink-0"
              />
              <label htmlFor="signup-terms" className="text-[11px] text-muted-foreground cursor-pointer select-none leading-relaxed">
                I agree to the{" "}
                <Link href="/terms" className="text-primary hover:underline font-medium">Terms of Service</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-primary hover:underline font-medium">Privacy Policy</Link>
              </label>
            </div>

            {/* Submit */}
            <button
              type="button"
              className="w-full h-9 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-md shadow-primary/20 transition-all active:scale-[0.98]"
            >
              Create free account
            </button>
          </form>

          {/* Login link */}
          <p className="text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
