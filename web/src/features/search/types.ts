export type SearchDocument = {
  id: string;
  title: string | null;
  abstract: string | null;
};

export type SearchRequest = {
  query: string;
};

export type SearchResponse = {
  total: number;
  documents: SearchDocument[];
};