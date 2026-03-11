import pkg from "whatsapp-web.js";
import puppeteer from "puppeteer";

const { Client, LocalAuth } = pkg;

export const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: false,
    executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  }
});

// Promise-based readiness tracker
let clientReadyPromise = null;
let clientReadyResolver = null;

client.on("ready", () => {
  console.log("WhatsApp client is ready!");
  if (clientReadyResolver) {
    clientReadyResolver();
    clientReadyResolver = null;
    clientReadyPromise = null;
  }
});

client.on("disconnected", () => {
  console.log("WhatsApp client disconnected");
  // Reset the ready promise so next messages will wait for reconnection
  clientReadyPromise = null;
  clientReadyResolver = null;
});

client.on("failure", (error) => {
  console.error("WhatsApp client failure:", error);
  // Reset the ready promise on failure
  clientReadyPromise = null;
  clientReadyResolver = null;
});

// Export function to wait for client to be ready
export const waitForClientReady = () => {
  if (client.info && client.pupPage && !client.pupPage.isClosed()) {
    return Promise.resolve();
  }
  
  // If already waiting, return existing promise
  if (clientReadyPromise) {
    return clientReadyPromise;
  }
  
  // Create new promise
  clientReadyPromise = new Promise((resolve) => {
    clientReadyResolver = resolve;
  });
  
  return clientReadyPromise;
};
