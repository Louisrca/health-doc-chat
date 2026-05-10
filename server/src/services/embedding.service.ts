import OpenAI from "openai";
import { prisma } from "../db/prisma.js";
import { Chunks } from "../models/chunks.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generateAndStoreEmbeddings = async (
  chunks: Chunks[],
  documentId: string,
): Promise<void> => {
  for (const chunk of chunks) {
    const embedding = await embedText(chunk.text);

    await prisma.$executeRaw`
      INSERT INTO "Chunk" (id, text, embedding, "documentId")
      VALUES (gen_random_uuid(), ${chunk.text}, ${`[${embedding.join(",")}]`}::vector, ${documentId})
    `;
  }
};

export const embedText = async (text: string): Promise<number[]> => {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return response.data[0].embedding;
};
