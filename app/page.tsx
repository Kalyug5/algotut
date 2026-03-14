import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background to-muted/40" />

      {/* Glow effect */}
      <div className="absolute -top-40 left-1/2 h-125 w-200 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="max-w-4xl text-center">

        {/* Badge */}
        <div className="mb-6 flex justify-center">
          <span className="rounded-full border px-4 py-1 text-sm text-muted-foreground backdrop-blur">
            🚀 AI Learning Platform
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Master{" "}
          <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Data Structures & Algorithms
          </span>{" "}
          with AI
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Your personal AI mentor that helps you understand DSA concepts,
          solve problems step-by-step, and prepare for coding interviews
          with real-world insights.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

          <Link href="/dashboard">
            <Button size="lg" className="px-8">
              Open Dashboard
            </Button>
          </Link>

          <Link href="/tutor">
            <Button variant="outline" size="lg" className="px-8">
              Try AI Tutor
            </Button>
          </Link>

        </div>

        {/* Trust indicator */}
        <p className="mt-8 text-sm text-muted-foreground">
          Built for developers preparing for coding interviews
        </p>

      </div>
    </main>
  )
}