"use client"

import { useRef } from "react"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { keywordCategories } from "@/mocks/keywords"
import type { Operator } from "../types"

const { climate, health } = keywordCategories

type QueryBuilderProps = {
  climateKeywords: string[]
  healthKeywords: string[]
  operator: Operator
  onClimateChange: (value: string[]) => void
  onHealthChange: (value: string[]) => void
  onOperatorChange: (value: Operator) => void
}

export function QueryBuilder({
  climateKeywords,
  healthKeywords,
  operator,
  onClimateChange,
  onHealthChange,
  onOperatorChange,
}: QueryBuilderProps) {
  const climateAnchor = useRef<HTMLDivElement>(null)
  const healthAnchor = useRef<HTMLDivElement>(null)

  return (
    <div className="space-y-4">

      {/* Climate */}

      <div className="min-w-0 space-y-2">
        <h2 className="text-sm font-medium">Climate</h2>

        <Combobox
          multiple
          items={climate}
          value={climateKeywords}
          onValueChange={onClimateChange}
        >
          <ComboboxChips
            ref={climateAnchor}
            className="w-full min-w-0"
          >
            <ComboboxValue>
              {climateKeywords.map(item => (
                <ComboboxChip key={item}>
                  {item}
                </ComboboxChip>
              ))}
            </ComboboxValue>

            <ComboboxChipsInput
              placeholder="Select climate keywords..."
            />
          </ComboboxChips>

          <ComboboxContent anchor={climateAnchor}>
            <ComboboxEmpty>No keywords found.</ComboboxEmpty>

            <ComboboxList>
              {group => (
                <ComboboxGroup
                  key={group.name}
                  items={group.items}
                >
                  <ComboboxLabel>
                    {group.name}
                  </ComboboxLabel>

                  <ComboboxCollection>
                    {item => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      {/* Boolean Operator */}

      <Select
        value={operator}
        onValueChange={value => {
          if (
            value === "AND" ||
            value === "OR" ||
            value === "AND NOT"
          ) {
            onOperatorChange(value)
          }
        }}
      >
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="AND">AND</SelectItem>
          <SelectItem value="OR">OR</SelectItem>
          {/* <SelectItem value="AND NOT">AND NOT</SelectItem> */}
        </SelectContent>
      </Select>

      {/* Health */}

      <div className="min-w-0 space-y-2">
        <h2 className="text-sm font-medium">Health</h2>

        <Combobox
          multiple
          items={health}
          value={healthKeywords}
          onValueChange={onHealthChange}
        >
          <ComboboxChips
            ref={healthAnchor}
            className="w-full min-w-0"
          >
            <ComboboxValue>
              {healthKeywords.map(item => (
                <ComboboxChip key={item}>
                  {item}
                </ComboboxChip>
              ))}
            </ComboboxValue>

            <ComboboxChipsInput
              placeholder="Select health keywords..."
            />
          </ComboboxChips>

          <ComboboxContent anchor={healthAnchor}>
            <ComboboxEmpty>No keywords found.</ComboboxEmpty>

            <ComboboxList>
              {group => (
                <ComboboxGroup
                  key={group.name}
                  items={group.items}
                >
                  <ComboboxLabel>
                    {group.name}
                  </ComboboxLabel>

                  <ComboboxCollection>
                    {item => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

    </div>
  )
}