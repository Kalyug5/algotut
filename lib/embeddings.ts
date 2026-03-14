import { OpenAIEmbeddings } from "@langchain/openai";


//created one instance of openAI embeddings

export const embeddings = new OpenAIEmbeddings({
    model : "text-embedding-3-small"
});

