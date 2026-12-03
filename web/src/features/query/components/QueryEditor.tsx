"use client"

import { Textarea } from "@/components/ui/textarea"

type QueryEditorProps = {
  value: string
  onChange: (value: string) => void
  invalid?: boolean
}

export function QueryEditor({
  value,
  onChange,
  invalid = false,
}: QueryEditorProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-sm font-medium">
        Boolean Query Expression
      </h2>

      <Textarea
        value={value}
        onChange={event => onChange(event.target.value)}
        placeholder="Enter your Boolean query..."
        className="min-h-48 w-full resize-y font-mono text-sm"
        spellCheck={false}
        aria-invalid={invalid}
      />

      <p className="text-xs text-muted-foreground">
        Supports AND, OR, NOT, parentheses,
        phrase search and wildcards.
      </p>
    </div>
  )
}