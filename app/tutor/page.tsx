"use client";

import { ChatMessage } from "@/components/chat/chat-message";
import { ChatInput } from "@/components/chat/chat-input";
import { useTutorStore } from "@/store/tutor-store";
import { useTutor } from "@/hooks/tutor/useTutor";
import { Header } from "@/components/header";

export default function TutorPage() {
  const { messages, addMessage } = useTutorStore();
  const { mutateAsync } = useTutor();

  const send = async (question: string) => {
    // add user message
    addMessage({ role: "user", content: question });

    // get AI response
    const response = await mutateAsync(question);

    // add assistant message
    addMessage({
      role: "assistant",
      content: response,
    });
  };

  return (
    <>
      <Header />

      <main className="relative flex justify-center px-4 py-10">

        {/* Background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-muted/40" />

        <div className="w-full max-w-4xl">

          {/* Page heading */}
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">
              AI DSA Tutor
            </h1>
            <p className="text-muted-foreground mt-2">
              Ask any Data Structures or Algorithms question and learn step-by-step.
            </p>
          </div>

          {/* Chat container */}
          <div className="flex flex-col h-[70vh] rounded-2xl border bg-background shadow-sm">

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground text-sm mt-20">
                  Ask something like:
                  <div className="mt-4 space-y-2">
                    <p>• Explain binary search</p>
                    <p>• What is dynamic programming?</p>
                    <p>• Solve two sum problem</p>
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <ChatMessage key={i} {...m} />
              ))}
            </div>

            {/* Input */}
            <div className="border-t p-4 bg-background">
              <ChatInput onSend={send} />
            </div>

          </div>
        </div>
      </main>
    </>
  );
}