export type Chunks = {
  text: string;
  index: number;
};

export type ChunkResult = {
  text: string;
  documentId: string;
};

export type Source = {
  documentName: string;
  excerpt: string;
};

export type RagResult = {
  answer: string;
  sources: Source[];
};
