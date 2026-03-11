import express from "express";
import { sendMessage, getStatus } from "../controllers/messageController.js";
import { apiAuth } from "../middleware/apiAuth.js";

const router = express.Router();

router.use(apiAuth);


router.get("/status", getStatus);


router.post("/send", sendMessage);

export default router;
