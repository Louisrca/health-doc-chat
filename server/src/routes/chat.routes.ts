import { Router } from "express";
import {
  getConversations,
  sendMessage,
  getMessagesByConversationId,
} from "../controllers/chat.controller.js";

const router = Router();

router.post("/", sendMessage);
router.get("/conversations", getConversations);
router.get("/conversations/:id/messages", getMessagesByConversationId);

export default router;
