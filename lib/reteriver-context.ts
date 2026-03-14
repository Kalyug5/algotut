import { vectorStore } from "./vector-store"

export const reteriverContext = async (question: string,type : string) => {
    if(type === "concept") {
        return vectorStore.similaritySearch(question,4,{
            type : "concept"
        })
    }else if(type === "hint" || type === "problem") {
        return vectorStore.similaritySearch(question,4,{
            type : "problem"
        })
    }

    return vectorStore.similaritySearch(question,4);
}