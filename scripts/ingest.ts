import "dotenv/config";
import fs from "fs";
import path from "path";
import { vectorStore } from "../lib/vector-store";
import { transformProblem, transformConcept } from "../lib/transform";

async function ingest() {
  const documents = [];

  // ---- PROBLEMS ----
  const problemsDir = path.join(process.cwd(), "data/problems");
  const problemFiles = fs.readdirSync(problemsDir);

  for (const file of problemFiles) {
    if (!file.endsWith(".json")) continue;

    const raw = fs.readFileSync(path.join(problemsDir, file), "utf-8");
    const problem = JSON.parse(raw);

    documents.push({
      pageContent: transformProblem(problem),
      metadata: {
        type: "problem",
        topic: problem.topic,
        difficulty: problem.difficulty,
        pattern: problem.pattern,
        problemId: problem.id,
      },
    });
  }

  // ---- CONCEPTS ----
  const conceptsDir = path.join(process.cwd(), "data/concepts");
  const conceptFiles = fs.readdirSync(conceptsDir);

  for (const file of conceptFiles) {
    if (!file.endsWith(".json")) continue;

    const raw = fs.readFileSync(path.join(conceptsDir, file), "utf-8");
    const concept = JSON.parse(raw);

    documents.push({
      pageContent: transformConcept(concept),
      metadata: {
        type: "concept",
        topic: concept.topic,
        conceptId: concept.id,
      },
    });
  }

  await vectorStore.addDocuments(documents);

  console.log("✅ Concepts + Problems ingested");
}

ingest();