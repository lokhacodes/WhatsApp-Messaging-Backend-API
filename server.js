import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

import app from "./src/app.js";
import { client } from "./src/config/whatsappClient.js";
import { initializeSocket } from "./src/sockets/socketHandler.js";
import { logger } from "./src/utils/logger.js";

dotenv.config();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

initializeSocket(io);

client.initialize();

server.listen(process.env.PORT, () => {
  logger.info(`Server running on port ${process.env.PORT}`);
});