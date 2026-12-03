import type { SearchResponse } from "../types";

type SearchResultsProps = {
  result: SearchResponse | null;
  loading: boolean;
  error: string | null;
};

export function SearchResults({
  result,
  loading,
  error,
}: SearchResultsProps) {
  if (loading) {
    return (
      <div className="rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">
          Searching documents...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border p-4">
        <p className="text-sm text-destructive">
          {error}
        </p>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">
          Search Results
        </h2>

        <p className="text-sm text-muted-foreground">
          {result.total} documents found
        </p>

        <p className="text-xs text-muted-foreground">
          Showing {result.documents.length} of{" "}
          {result.total} documents
        </p>
      </div>

      {result.documents.length === 0 && (
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            No documents found.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {result.documents.map((doc) => (
          <article
            key={doc.id}
            className="space-y-2 rounded-lg border p-4"
          >
            <p className="text-xs text-muted-foreground">
              {doc.id}
            </p>

            <h3 className="font-medium">
              {doc.title || "Untitled"}
            </h3>

            <p className="text-sm text-muted-foreground">
              {doc.abstract || "No abstract available."}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}