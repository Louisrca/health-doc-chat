import { Router } from "express";
import multer from "multer";
import {
  uploadDocument,
  getDocuments,
  deleteDocument,
} from "../controllers/documents.controller.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), uploadDocument);
router.get("/", getDocuments);
router.delete("/:id", deleteDocument);

export default router;
