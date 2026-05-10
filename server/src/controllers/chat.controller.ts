import { Request, Response } from "express";
import { ragSearch } from "../services/rag.service.js";
import { prisma } from "../db/prisma.js";

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { question, conversationId } = req.body;

    if (!question || !conversationId) {
      res.status(400).json({ error: "question et conversationId sont requis" });
      return;
    }

    const history = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
    });

    const { answer, sources } = await ragSearch(question, history);

    await prisma.message.createMany({
      data: [
        { role: "USER", content: question, conversationId },
        { role: "ASSISTANT", content: answer, conversationId },
      ],
    });

    res.status(200).json({ answer, sources });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors du chat" });
  }
};
