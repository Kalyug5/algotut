import { useMutation } from "@tanstack/react-query"

export const useTutor = () => {
  return useMutation({
    mutationFn: async (question: string) => {

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      })

      if (!res.ok) {
        throw new Error("Failed to fetch response")
      }

      const data = await res.json()

      return data.answer
    },
  })
}