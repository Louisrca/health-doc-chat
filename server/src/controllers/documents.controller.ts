import { Request, Response } from "express";
import { extractAndChunkPDF } from "../services/pdf.service.js";
import { generateAndStoreEmbeddings } from "../services/embedding.service.js";
import { prisma } from "../db/prisma.js";

export const uploadDocument = async (req: Request, res: Response) => {
  try {
    const file = req.file;

    if (!file) {
      res.status(400).json({ error: "Aucun fichier fourni" });
      return;
    }

    const document = await prisma.document.create({
      data: {
        name: file.originalname,
        size: file.size,
        fileData: Buffer.from(
          file.buffer,
        ) as unknown as Uint8Array<ArrayBuffer>,
      },
    });

    const chunks = await extractAndChunkPDF(file.buffer);

    await generateAndStoreEmbeddings(chunks, document.id);

    res.status(201).json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors de l'upload" });
  }
};

export const getDocuments = async (req: Request, res: Response) => {
  try {
    const documents = await prisma.document.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        size: true,
        createdAt: true,
        _count: { select: { chunks: true } },
      },
    });

    res.status(200).json(documents);
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la récupération" });
  }
};

export const downloadDocument = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: { id },
      select: { name: true, fileData: true },
    });

    if (!document) {
      res.status(404).json({ error: "Document introuvable" });
      return;
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${encodeURIComponent(document.name)}"`,
    );
    res.status(200).send(Buffer.from(document.fileData));
  } catch (error) {
    res.status(500).json({ error: "Erreur lors du téléchargement" });
  }
};

export const deleteDocument = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({ error: "ID du document requis" });
      return;
    }

    await prisma.document.delete({ where: { id } });

    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la suppression" });
  }
};
