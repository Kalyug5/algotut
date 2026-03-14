import { ChatPromptTemplate } from "@langchain/core/prompts"
import { ChatOpenAI } from "@langchain/openai"



const model = new ChatOpenAI({
    model : "gpt-4.1-nano",
    temperature : 0,
})

export const queryClasifierPrompt = ChatPromptTemplate.fromTemplate(`
Classify the user's DSA question into one of these categories:

concept
problem
hint
practice
general

Question:
{question}

Return only the category.
`);


export const clasifyQuery = async (question : string) => {
    const prompt = await queryClasifierPrompt.invoke({question});

    const response = await model.invoke(prompt);

    return response.content?.toString().trim();
}