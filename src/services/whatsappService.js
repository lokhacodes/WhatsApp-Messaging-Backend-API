
import { client, waitForClientReady } from "../config/whatsappClient.js";
import { logger } from "../utils/logger.js";

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000;

export const sendMessageService = async (phone, message) => {
  
  await waitForClientReady();

  const chatId = `${phone}@c.us`;

  let lastError;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      logger.info(`Attempt ${attempt}: Sending message to ${phone}`);
      const result = await client.sendMessage(chatId, message);
      
      
      logger.info(`Message send response:`, JSON.stringify(result, null, 2));
      
      return result;
    } catch (error) {
      lastError = error;
      logger.warn(`Attempt ${attempt} failed: ${error.message}`);
      
      
      if (error.message?.includes('detached Frame') || error.message?.includes('Target closed')) {
        if (attempt < MAX_RETRIES) {
          logger.info(`Retrying after ${RETRY_DELAY}ms...`);
          await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
          
          await waitForClientReady();
        }
      } else {
        
        break;
      }
    }
  }
  
  throw lastError;
};
