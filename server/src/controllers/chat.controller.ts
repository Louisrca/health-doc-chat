import { Request, Response } from "express";
import { ragSearch } from "../services/rag.service.js";
import { prisma } from "../db/prisma.js";
import { formatConversationName } from "../services/conversion-naming.service.js";

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { question, conversationId: rawConversationId } = req.body;

    console.log("Received conversationId:", rawConversationId);

    if (!question) {
      res.status(400).json({ error: "question est requise" });
      return;
    }

    let conversationId: string = rawConversationId;

    const conversationName = formatConversationName(question);

    if (!conversationId) {
      const conversation = await prisma.conversation.create({
        data: { name: conversationName },
      });
      conversationId = conversation.id;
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

    res.status(200).json({ answer, sources, conversationId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors du chat" });
  }
};

export const getConversations = async (req: Request, res: Response) => {
  try {
    const conversations = await prisma.conversation.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json(conversations);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération des conversations" });
  }
};

export const getMessagesByConversationId = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  console.log("🚀 ~ getMessagesByConversationId ~ req:", req);

  try {
    const { id } = req.params;

    console.log("Received conversationId:", id);

    const messages = await prisma.message.findMany({
      where: { conversationId: id },
      orderBy: { createdAt: "asc" },
    });
    res.status(200).json(messages);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération des messages" });
  }
};
