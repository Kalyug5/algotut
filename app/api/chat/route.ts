import { ragChain } from "@/lib/rag-chain";
import { NextResponse } from "next/server";

export const POST = async (req : Request) => {
    const { question } = await req.json();
    const reponse = await ragChain(question)

    return NextResponse.json({
        answer : reponse,
    });
}