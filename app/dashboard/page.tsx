import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Brain, Code, MessageSquare, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your DSA learning progress and continue practicing.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">
              Concepts Learned
            </CardTitle>

            <Brain className="h-5 w-5 text-primary" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <CardDescription>
              Arrays, Hashmaps, Sliding Window
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">
              Problems Solved
            </CardTitle>

            <Code className="h-5 w-5 text-primary" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <CardDescription>
              Easy: 15 • Medium: 7 • Hard: 2
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">
              AI Tutor Sessions
            </CardTitle>

            <MessageSquare className="h-5 w-5 text-primary" />
          </CardHeader>

          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <CardDescription>
              Last session today
            </CardDescription>
          </CardContent>
        </Card>

      </div>

      {/* Learning + Practice */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Continue Learning */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
            <CardDescription>
              Pick up where you left off
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">

            <div className="flex items-center justify-between text-sm">
              <span>📘 Array Fundamentals</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>🧠 Sliding Window Pattern</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>🔁 Two Pointer Technique</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

          </CardContent>
        </Card>

        {/* Suggested Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Suggested Practice</CardTitle>
            <CardDescription>
              Recommended problems for you
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">

            <div className="flex items-center justify-between text-sm">
              <span>Two Sum</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>Best Time to Buy Stock</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>Product of Array Except Self</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground"/>
            </div>

          </CardContent>
        </Card>

      </div>

      {/* Recent Activity */}
      <Card>

        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest learning interactions
            </CardDescription>
          </div>

          <Link href="/tutor">
            <Button size="sm">
              Open Tutor
            </Button>
          </Link>

        </CardHeader>

        <CardContent className="space-y-3 text-sm text-muted-foreground">

          <p>Asked AI Tutor about Two Sum</p>

          <p>Practiced Array Problems</p>

          <p>Learned Sliding Window</p>

        </CardContent>

      </Card>

    </div>
  )
}