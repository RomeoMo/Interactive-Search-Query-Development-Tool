export type QueryMode = "builder" | "editor"

export type Operator = "AND" | "OR" | "AND NOT"

export type ASTNode =
  | {
      type: "AND" | "OR"
      children: ASTNode[]
    }
  | {
      type: "NOT"
      child: ASTNode
    }
  | {
      type: "TERM" | "PHRASE" | "WILDCARD"
      value: string
    }