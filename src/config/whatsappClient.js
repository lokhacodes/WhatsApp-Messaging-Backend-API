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
  
  clientReadyPromise = null;
  clientReadyResolver = null;
});

client.on("failure", (error) => {
  console.error("WhatsApp client failure:", error);
  
  clientReadyPromise = null;
  clientReadyResolver = null;
});


export const waitForClientReady = () => {
  if (client.info && client.pupPage && !client.pupPage.isClosed()) {
    return Promise.resolve();
  }
  
  
  if (clientReadyPromise) {
    return clientReadyPromise;
  }
  
  
  clientReadyPromise = new Promise((resolve) => {
    clientReadyResolver = resolve;
  });
  
  return clientReadyPromise;
};
