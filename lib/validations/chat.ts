import { z } from "zod";

export const ChatSchema = z.object({
  question: z
    .string()
    .min(3, "Question must be at least 3 characters")
    .max(500),
});

export type ChatSchemaType = z.infer<typeof ChatSchema>;