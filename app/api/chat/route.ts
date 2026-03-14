import { ragChain } from "@/lib/rag-chain"
import { ChatSchema } from "@/lib/validations/chat"

export async function POST(req: Request) {

  const body = await req.json()

  const parsed = ChatSchema.safeParse(body)

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request" },
      { status: 400 }
    )
  }

  const { question } = parsed.data

  const answer = await ragChain(question)

  return Response.json({
    answer
  })
}