import type { ASTNode } from "./types"

export function tokenize(query: string): string[] {
  const pattern = /\s+|"[^"]*"|[()]|[^\s()"]+/gy
  const tokens: string[] = []

  let position = 0

  while (position < query.length) {
    pattern.lastIndex = position

    const match = pattern.exec(query)

    if (!match) {
      throw new Error(
        `Invalid syntax at position ${position + 1}`
      )
    }

    if (match[0].trim()) {
      tokens.push(match[0])
    }

    position = pattern.lastIndex
  }

  return tokens
}

export function parseQuery(query: string): ASTNode {
  const tokens = tokenize(query)
  let position = 0

  function peek(): string | undefined {
    return tokens[position]
  }

  function consume(): string | undefined {
    return tokens[position++]
  }

  function parsePrimary(): ASTNode {
    const token = consume()

    if (!token) {
      throw new Error("Unexpected end of query")
    }

    if (token === "(") {
      const node = parseOr()

      if (consume() !== ")") {
        throw new Error("Expected closing parenthesis")
      }

      return node
    }

    if ([")", "AND", "OR", "NOT"].includes(token)) {
      throw new Error(`Unexpected token: ${token}`)
    }

    if (token.startsWith('"')) {
      const value = token.slice(1, -1)

      if (!value.trim()) {
        throw new Error("Empty phrase")
      }

      return {
        type: "PHRASE",
        value,
      }
    }

    if (token.includes("*") || token.includes("?")) {
      return {
        type: "WILDCARD",
        value: token,
      }
    }

    return {
      type: "TERM",
      value: token,
    }
  }

  function parseNot(): ASTNode {
    if (peek() === "NOT") {
      consume()

      return {
        type: "NOT",
        child: parseNot(),
      }
    }

    return parsePrimary()
  }

  function parseAnd(): ASTNode {
    const children = [parseNot()]

    while (peek() === "AND") {
      consume()
      children.push(parseNot())
    }

    return children.length === 1
      ? children[0]
      : {
          type: "AND",
          children,
        }
  }

  function parseOr(): ASTNode {
    const children = [parseAnd()]

    while (peek() === "OR") {
      consume()
      children.push(parseAnd())
    }

    return children.length === 1
      ? children[0]
      : {
          type: "OR",
          children,
        }
  }

  const ast = parseOr()

  if (position < tokens.length) {
    throw new Error(`Unexpected token: ${peek()}`)
  }

  return ast
}