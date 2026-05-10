import { PDFParse } from "pdf-parse";
import { Chunks } from "../models/chunks.js";
import { CHUNK_SIZE, OVERLAP } from "./constants.js";

const extractText = async (buffer: Buffer): Promise<string> => {
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  await parser.destroy();
  return result.text;
};

const chunkText = (text: string): Chunks[] => {
  const chunks: Chunks[] = [];
  let i = 0;
  let index = 0;

  while (i < text.length) {
    const chunk = text.slice(i, i + CHUNK_SIZE).trim();
    if (chunk) {
      chunks.push({ text: chunk, index });
      index++;
    }
    i += CHUNK_SIZE - OVERLAP;
  }

  return chunks;
};

export const extractAndChunkPDF = async (buffer: Buffer): Promise<Chunks[]> => {
  const text = await extractText(buffer);
  const chunks = chunkText(text);
  return chunks;
};
