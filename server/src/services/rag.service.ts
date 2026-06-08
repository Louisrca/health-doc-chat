import { observeOpenAI } from "@langfuse/openai";
import { propagateAttributes, startActiveObservation } from "@langfuse/tracing";
import { embedText } from "./embedding.service.js";
import { prisma } from "../db/prisma.js";
import { Message } from "../generated/prisma/index.js";
import { ChunkResult, RagResult, Source } from "../models/chunks.js";
import { openaiClient } from "./constants.js";

export const ragSearch = async (
  question: string,
  history: Message[],
  conversationId?: string,
): Promise<RagResult> => {
  return propagateAttributes({ sessionId: conversationId }, () =>
    startActiveObservation("chat-response", async (trace) => {
      trace.update({ input: question });

      const questionVector = await embedText(question);
      const vectorString = `[${questionVector.join(",")}]`;

      let chunks: ChunkResult[] = [];
      await startActiveObservation("retrieve-context", async (span) => {
        chunks = await prisma.$queryRaw<ChunkResult[]>`
          SELECT text, "documentId"
          FROM "Chunk"
          ORDER BY embedding <-> ${vectorString}::vector
          LIMIT 5
        `;
        span.update({ output: `${chunks.length} chunks retrieved` });
      });

      if (chunks.length === 0) {
        const answer =
          "Aucun document pertinent trouvé. Veuillez uploader des documents avant de poser une question.";
        trace.update({ output: answer });
        return { answer, sources: [] };
      }

      const documentIds = [...new Set(chunks.map((c) => c.documentId))];
      const documents = await prisma.document.findMany({
        where: { id: { in: documentIds } },
        select: { id: true, name: true },
      });

      const docMap = Object.fromEntries(documents.map((d) => [d.id, d.name]));
      const context = chunks.map((c) => c.text).join("\n\n");

      const conversationHistory = history.map((m) => ({
        role: m.role === "USER" ? ("user" as const) : ("assistant" as const),
        content: m.content,
      }));

      const openai = observeOpenAI(openaiClient, {
        generationName: "rag-completion",
      });

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `Tu es un assistant spécialisé en santé au travail.
Réponds uniquement en te basant sur le contexte fourni ci-dessous.
Si la réponse ne se trouve pas dans le contexte, dis-le clairement sans inventer.
Cite toujours le document source dans ta réponse.

Contexte :
${context}`,
          },
          ...conversationHistory,
          { role: "user", content: question },
        ],
      });

      const answer = completion.choices[0].message.content ?? "";
      const sources: Source[] = chunks.map((c) => ({
        documentName: docMap[c.documentId] ?? "Document inconnu",
        excerpt: c.text.slice(0, 150) + "...",
      }));

      trace.update({ output: answer });
      return { answer, sources };
    }),
  );
};
