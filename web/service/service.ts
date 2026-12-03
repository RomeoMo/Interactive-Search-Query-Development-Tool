export type Document = {
  id: string
  title: string
  abstract: string | null
  publication_year: number | null
  doi?: string | null
}

export type SearchResponse = {
  total: number
  documents: Document[]
}

export async function searchDocuments(
  query: string
): Promise<SearchResponse> {
  const params = new URLSearchParams({
    q: query,
    size: "20",
  })

  const response = await fetch(`/api/search?${params}`)

  if (!response.ok) {
    throw new Error("Search failed")
  }

  return response.json()
}