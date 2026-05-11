export type Document = {
  id: string;
  name: string;
  size: number;
  createdAt: string;
  _count: { chunks: number };
};
