import { sendMessageService } from "../services/whatsappService.js";
import { messageQueue } from "../services/queueService.js";
import { validatePhoneNumber, validateMessagePayload } from "../utils/phoneValidator.js";
import { client, waitForClientReady } from "../config/whatsappClient.js";
import { logger } from "../utils/logger.js";

export const sendMessage = async (req, res, next) => {
  try {
    const { phone, message } = req.body;

    // Validate payload
    const validation = validateMessagePayload(phone, message);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        message: validation.error
      });
    }

    // Check if WhatsApp client is ready - wait for it if not
    try {
      await waitForClientReady();
    } catch (waitError) {
      logger.warn("Failed to wait for client ready:", waitError.message);
      return res.status(503).json({
        success: false,
        error: "Service unavailable",
        message: "WhatsApp client is not ready. Please scan QR code first."
      });
    }

    // Double-check client info exists after waiting
    if (!client.info) {
      logger.warn("Message send attempted while client not ready");
      return res.status(503).json({
        success: false,
        error: "Service unavailable",
        message: "WhatsApp client is not ready. Please scan QR code first."
      });
    }

    // Format phone number
    const phoneValidation = validatePhoneNumber(phone);
    const formattedPhone = phoneValidation.formatted;

    // Add to queue and get result
    const queueTask = await messageQueue.add(async () => {
      logger.info(`Sending message to ${formattedPhone}`);
      const result = await sendMessageService(formattedPhone, message);
      
      // Validate result structure with comprehensive checks
      if (!result) {
        logger.error("Empty result from sendMessageService");
        throw new Error("Empty response from WhatsApp service");
      }
      
      const messageId = result.key?.id || result.key?.remote || result.id || "unknown";
      const timestamp = result.timestamp || Date.now();
      
      logger.info(`Message sent successfully, ID: ${messageId}`);
      
      return {
        messageId: messageId,
        timestamp: timestamp,
        status: "sent"
      };
    });

    // Wait for queue task to complete
    const result = await queueTask;

    logger.info(`Message sent successfully to ${formattedPhone}`);

    res.status(201).json({
      success: true,
      message: "Message queued for sending",
      data: {
        messageId: result.messageId,
        phone: formattedPhone,
        status: result.status,
        timestamp: result.timestamp
      }
    });

  } catch (error) {
    logger.error("Error sending message:", error);
    next(error);
  }
};

export const getStatus = (req, res, next) => {
  try {
    const isReady = !!client.info;
    const user = client.info?.wid?.user || null;

    res.json({
      success: true,
      data: {
        status: isReady ? "connected" : "disconnected",
        user: user,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
};

