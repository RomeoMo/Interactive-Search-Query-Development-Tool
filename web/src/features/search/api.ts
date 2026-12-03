import type {
  SearchRequest,
  SearchResponse,
} from "./types";

export async function searchDocuments(
  request: SearchRequest
): Promise<SearchResponse> {
  const response = await fetch("/api/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(
      `Search failed: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}