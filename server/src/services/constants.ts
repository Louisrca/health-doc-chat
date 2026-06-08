import OpenAI from "openai";

export const CHUNK_SIZE = 500;
export const OVERLAP = 50;
export const openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
