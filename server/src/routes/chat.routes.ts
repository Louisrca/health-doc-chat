import { Router } from "express";
import {
  getConversations,
  sendMessage,
  getMessagesByConversationId,
  deleteConversation,
} from "../controllers/chat.controller.js";

const router = Router();

router.post("/", sendMessage);
router.get("/conversations", getConversations);
router.get("/conversations/:id/messages", getMessagesByConversationId);
router.delete("/conversations/:id", deleteConversation);

export default router;
