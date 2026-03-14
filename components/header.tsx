"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight">
            AI DSA Tutor
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link
            href="/dashboard"
            className="transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>

          <Link
            href="/tutor"
            className="transition-colors hover:text-foreground"
          >
            AI Tutor
          </Link>

          <Link
            href="#features"
            className="transition-colors hover:text-foreground"
          >
            Features
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link href="/tutor">
            <Button size="sm">Start Learning</Button>
          </Link>
        </div>

      </div>
    </header>
  )
}