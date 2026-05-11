import { Router } from "express";
import multer from "multer";
import {
  uploadDocument,
  getDocuments,
  deleteDocument,
  downloadDocument,
} from "../controllers/documents.controller.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), uploadDocument);
router.get("/", getDocuments);
router.get("/:id/download", downloadDocument);
router.delete("/:id", deleteDocument);

export default router;
