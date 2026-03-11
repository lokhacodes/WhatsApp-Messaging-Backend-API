import express from "express";
import { sendMessage, getStatus } from "../controllers/messageController.js";
import { apiAuth } from "../middleware/apiAuth.js";

const router = express.Router();

// Apply API key auth to all routes
router.use(apiAuth);

// Health check and status endpoint
router.get("/status", getStatus);

// Send message endpoint
router.post("/send", sendMessage);

export default router;
