import express from "express";
import cors from "cors";

import messageRoutes from "./routes/messageRoutes.js";
import { apiLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(apiLimiter);

app.use("/api/messages", messageRoutes);

app.use(errorHandler);

export default app;