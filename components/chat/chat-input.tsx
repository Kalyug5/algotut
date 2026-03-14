"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"

export function ChatInput({
  onSend,
}: {
  onSend: (msg: string) => void
}) {
  const [value, setValue] = useState("")

  const send = () => {
    if (!value.trim()) return
    onSend(value)
    setValue("")
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background p-2 shadow-sm">

      <Input
        placeholder="Ask about arrays, dynamic programming, two sum..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="border-0 focus-visible:ring-0 text-sm"
      />

      <Button
        size="icon"
        onClick={send}
        disabled={!value.trim()}
        className="rounded-lg"
      >
        <Send className="h-4 w-4" />
      </Button>

    </div>
  )
}