import { vectorStore } from "./vector-store";


export const reteriver = vectorStore.asRetriever({
    k : 4
})