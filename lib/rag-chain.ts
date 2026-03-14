import { ChatOpenAI } from "@langchain/openai";
import { tutorPrompt } from "./prompts";
import { clasifyQuery } from "./query-classifier";
import { reteriverContext } from "./reteriver-context";

const model = new ChatOpenAI({
    model : "gpt-4.1-nano",
    temperature : 0.2
});


export const ragChain = async (question : string) => {
    const type = await clasifyQuery(question);
    const docs = await reteriverContext(question,type);
    const context = docs.map((doc) => doc.pageContent).join("\n\n");

    const prompt = await tutorPrompt.invoke({
        context,
        question
    })

    const response = await model.invoke(prompt);

    return response.content;
}
