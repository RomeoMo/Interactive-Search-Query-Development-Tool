"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  ChevronRight,
  Search,
} from "lucide-react";

import { QueryBuilder } from "@/features/query/components/QueryBuilder";
import { QueryEditor } from "@/features/query/components/QueryEditor";

import { parseQuery } from "@/features/query/parser";

import type {
  ASTNode,
  Operator,
  QueryMode,
} from "@/features/query/types";

import { searchDocuments } from "@/features/search/api";

import type {
  SearchResponse,
} from "@/features/search/types";

import { SearchResults } from "@/features/search/components/SearchResults";


/* ========================================
   AST Visualization
======================================== */

function renderAST(node: ASTNode) {
  if (node.type === "AND" || node.type === "OR") {
    return (
      <Collapsible defaultOpen>
        <CollapsibleTrigger
          className="group flex items-center gap-2"
        >
          <ChevronRight
            className="
              size-4
              transition-transform
              group-data-[state=open]:rotate-90
            "
          />

          <span className="font-semibold">
            {node.type}
          </span>
        </CollapsibleTrigger>

        <CollapsibleContent
          className="ml-2 space-y-2 border-l pl-4 pt-2"
        >
          {node.children.map((child, index) => (
            <div key={index}>
              {renderAST(child)}
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  if (node.type === "NOT") {
    return (
      <Collapsible defaultOpen>
        <CollapsibleTrigger
          className="group flex items-center gap-2"
        >
          <ChevronRight
            className="
              size-4
              transition-transform
              group-data-[state=open]:rotate-90
            "
          />

          <span className="font-semibold">
            NOT
          </span>
        </CollapsibleTrigger>

        <CollapsibleContent
          className="ml-2 border-l pl-4 pt-2"
        >
          {renderAST(node.child)}
        </CollapsibleContent>
      </Collapsible>
    );
  }

  if ("value" in node) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">
          {node.type}
        </span>

        <span className="font-mono text-sm">
          {node.value}
        </span>
      </div>
    );
  }

  return null;
}


/* ========================================
   Page Component
======================================== */

export default function Page() {

  /* Query States */

  const [mode, setMode] =
    useState<QueryMode>("builder");

  const [climateKeywords, setClimateKeywords] =
    useState<string[]>([]);

  const [healthKeywords, setHealthKeywords] =
    useState<string[]>([]);

  const [operator, setOperator] =
    useState<Operator>("AND");

  const [rawQuery, setRawQuery] =
    useState("");


  /* Search States */

  const [searchResult, setSearchResult] =
    useState<SearchResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [searchError, setSearchError] =
    useState<string | null>(null);


  /* Generate Boolean Query */

  const builderQuery = useMemo(() => {
    const climate = climateKeywords.join(" OR ");
    const health = healthKeywords.join(" OR ");

    if (climate && health) {
      return `(${climate}) ${operator} (${health})`;
    }

    if (climate) {
      return `(${climate})`;
    }

    if (health) {
      return `(${health})`;
    }

    return "";
  }, [
    climateKeywords,
    healthKeywords,
    operator,
  ]);


  const query =
    mode === "builder"
      ? builderQuery
      : rawQuery;


  /* Parse Boolean Query */

  const { ast, parseError } = useMemo(() => {
    if (!query.trim()) {
      return {
        ast: null,
        parseError: null,
      };
    }

    try {
      return {
        ast: parseQuery(query),
        parseError: null,
      };
    } catch (error) {
      return {
        ast: null,
        parseError:
          error instanceof Error
            ? error.message
            : "Invalid query",
      };
    }
  }, [query]);


  /* Switch Query Mode */

  function handleModeChange(nextMode: QueryMode) {
    if (loading || nextMode === mode) {
      return;
    }

    setMode(nextMode);

    setClimateKeywords([]);
    setHealthKeywords([]);
    setOperator("AND");
    setRawQuery("");

    setSearchResult(null);
    setSearchError(null);
  }


  /* Execute Search */

  async function handleSearch() {
    if (!query.trim() || !ast || loading) {
      return;
    }

    setLoading(true);
    setSearchError(null);
    setSearchResult(null);

    try {
      const result = await searchDocuments({
        query,
      });

      setSearchResult(result);
    } catch (error) {
      setSearchError(
        error instanceof Error
          ? error.message
          : "Search failed"
      );
    } finally {
      setLoading(false);
    }
  }


  /* Reset */

  function handleReset() {
    if (loading) {
      return;
    }

    setClimateKeywords([]);
    setHealthKeywords([]);
    setOperator("AND");
    setRawQuery("");

    setSearchResult(null);
    setSearchError(null);
  }


  /* Render */

  return (
    <main className="mx-auto w-[80vw] space-y-6 p-6">

      {/* Header */}

      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">
          Interactive Query Development
        </h1>

        <p className="text-sm text-muted-foreground">
          Build and analyze Boolean search queries.
        </p>
      </header>


      {/* Query Input */}

      <Tabs
        value={mode}
        onValueChange={(value) =>
          handleModeChange(value as QueryMode)
        }
      >
        <TabsList>
          <TabsTrigger
            value="builder"
            disabled={loading}
          >
            Query Builder
          </TabsTrigger>

          <TabsTrigger
            value="editor"
            disabled={loading}
          >
            Query Editor
          </TabsTrigger>
        </TabsList>


        <TabsContent
          value="builder"
          className="mt-4"
        >
          <QueryBuilder
            climateKeywords={climateKeywords}
            healthKeywords={healthKeywords}
            operator={operator}
            onClimateChange={setClimateKeywords}
            onHealthChange={setHealthKeywords}
            onOperatorChange={setOperator}
          />
        </TabsContent>


        <TabsContent
          value="editor"
          className="mt-4"
        >
          <QueryEditor
            value={rawQuery}
            onChange={setRawQuery}
            invalid={Boolean(parseError)}
          />
        </TabsContent>
      </Tabs>


      {/* Generated Query */}

      <section className="space-y-2">
        <h2 className="text-sm font-semibold">
          Generated Query
        </h2>

        <div
          className="
            min-h-20
            whitespace-pre-wrap
            break-words
            rounded-lg
            border
            bg-muted/40
            p-4
            font-mono
            text-sm
          "
        >
          {query || "No query generated."}
        </div>

        {parseError && (
          <p className="text-sm text-destructive">
            {parseError}
          </p>
        )}
      </section>


      {/* Actions */}

      <div className="flex items-center gap-2">
        <Button
          onClick={handleSearch}
          disabled={
            loading ||
            !query.trim() ||
            !ast
          }
        >
          <Search className="size-4" />

          {loading
            ? "Searching..."
            : "Search"}
        </Button>

        <Button
          variant="outline"
          onClick={handleReset}
          disabled={loading}
        >
          Reset
        </Button>
      </div>


      {/* AST Visualization */}

      {ast && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">
            Abstract Syntax Tree
          </h2>

          <div className="rounded-lg border p-4">
            {renderAST(ast)}
          </div>
        </section>
      )}


      {/* Search Results */}

      <SearchResults
        result={searchResult}
        loading={loading}
        error={searchError}
      />

    </main>
  );
}