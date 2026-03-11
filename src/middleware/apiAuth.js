import { logger } from "../utils/logger.js";

export const apiAuth = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  
  // Skip auth in development if no key configured
  if (!process.env.API_KEY) {
    return next();
  }

  if (!apiKey) {
    logger.warn("API request missing API key", { ip: req.ip });
    return res.status(401).json({
      success: false,
      error: "API key required",
      message: "Please provide X-API-KEY header"
    });
  }

  if (apiKey !== process.env.API_KEY) {
    logger.warn("Invalid API key attempted", { ip: req.ip });
    return res.status(403).json({
      success: false,
      error: "Invalid API key"
    });
  }

  next();
};

