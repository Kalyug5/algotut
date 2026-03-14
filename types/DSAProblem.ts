export interface DSAProblem {
  id: string
  type: "problem"
  title: string
  topic: string
  difficulty: "easy" | "medium" | "hard"
  pattern: string
  companies: string[]
  problemStatement: string
  bruteForce: {
    explanation: string
    code: string
    timeComplexity: string
    spaceComplexity: string
  }
  optimized: {
    explanation: string
    code: string
    timeComplexity: string
    spaceComplexity: string
  }
  edgeCases: Array<string>
  followUps: Array<string>
  tags: Array<string>
  hints : Array<string>
}