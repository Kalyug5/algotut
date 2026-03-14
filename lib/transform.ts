import { CommonAlgo, DSAConcept } from "@/types/DSAConcept";
import { DSAProblem } from "@/types/DSAProblem"

export const transformProblem = (problem: DSAProblem) => {
  return `
Title: ${problem.title}
Topic: ${problem.topic}
Difficulty: ${problem.difficulty}
Pattern: ${problem.pattern}

Problem:
${problem.problemStatement}

Optimized Solution:
${problem.optimized.code}

Time Complexity: ${problem.optimized.timeComplexity}
Space Complexity: ${problem.optimized.spaceComplexity}

Hints:
${problem.hints?.join("\n")}
  `;
}

export const transformConcept = (concept: DSAConcept) => {
  return `
Title: ${concept.title}
Topic: ${concept.topic}

Definition:
${concept.definition}

Intuition:
${concept.intuition}

Internal Working:
${concept.internalWorking}

Operations Complexity:
Access: ${concept.operationsComplexity.access}
Insertion: ${concept.operationsComplexity.insertion}
Deletion: ${concept.operationsComplexity.deletion}

Common Patterns:
${concept.commonAlog.map((p: CommonAlgo) =>
    `${p.name}: ${p.explanation}`
  ).join("\n")}
  `;
}