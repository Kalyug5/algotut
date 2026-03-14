import { create } from "zustand";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface TutorState {
  messages: Message[];
  addMessage: (msg: Message) => void;
  updateLastMessage: (content: string) => void;
}

export const useTutorStore = create<TutorState>((set) => ({
  messages: [],

  addMessage: (msg) =>
    set((state) => ({
      messages: [...state.messages, msg],
    })),

  updateLastMessage: (content) =>
    set((state) => {
      const messages = [...state.messages];
      messages[messages.length - 1].content = content;
      return { messages };
    }),
}));