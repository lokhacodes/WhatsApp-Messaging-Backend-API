import QRCode from "qrcode";
import { client } from "../config/whatsappClient.js";
import { logger } from "../utils/logger.js";

export const initializeSocket = (io) => {

  client.on("qr", async (qr) => {
    const qrImage = await QRCode.toDataURL(qr);
    io.emit("qr", qrImage);
  });

  client.on("ready", () => {
    logger.info("WhatsApp Client Ready");
    io.emit("ready", "WhatsApp Connected");
  });

  client.on("authenticated", () => {
    logger.info("WhatsApp Authenticated");
  });

  client.on("disconnected", (reason) => {
    logger.error("WhatsApp disconnected", reason);
    client.initialize();
  });

};
