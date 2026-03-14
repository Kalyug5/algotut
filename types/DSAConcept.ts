export type CommonAlgo = {
    name : string;
    explanation : string;
}

type OperationalComplexity = {
    "access" : string;
    "search" : string;
    "insertion" : string;
    "deletion" :string 
}

export interface DSAConcept {
    id : string;
    type : "concept";
    topic : "array" | "string" | "linked-list" | "tree" | "graph";
    title : string;
    definition : string;
    intuition: string;
    internalWorking: string;
    operationsComplexity : OperationalComplexity;
    commonAlog : Array<CommonAlgo>;
    tags : Array<string>;
}