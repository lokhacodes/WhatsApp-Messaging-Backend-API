/**
 * Phone number validation utility
 * Validates and formats phone numbers for WhatsApp
 */

export const validatePhoneNumber = (phone) => {
  if (!phone) {
    return { valid: false, error: "Phone number is required" };
  }

  // Remove all spaces, dashes, and parentheses
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");

  // Check for valid digits
  const digitsOnly = cleaned.replace(/\D/g, "");
  
  if (digitsOnly.length < 10) {
    return { valid: false, error: "Phone number must have at least 10 digits" };
  }

  // Format for WhatsApp (add country code if missing)
  let formatted = digitsOnly;
  
  // If doesn't start with country code, assume +1 (US) or let WhatsApp handle it
  if (!cleaned.startsWith("+") && !cleaned.startsWith("1")) {
    // Return as-is, WhatsApp will handle the format
    formatted = cleaned;
  } else if (cleaned.startsWith("+")) {
    formatted = digitsOnly;
  } else if (cleaned.startsWith("1") && cleaned.length === 11) {
    formatted = digitsOnly;
  }

  return { valid: true, formatted };
};

/**
 * Validates message payload
 */
export const validateMessagePayload = (phone, message) => {
  const phoneValidation = validatePhoneNumber(phone);
  
  if (!phoneValidation.valid) {
    return { valid: false, error: phoneValidation.error };
  }

  if (!message || typeof message !== "string") {
    return { valid: false, error: "Message is required and must be a string" };
  }

  if (message.trim().length === 0) {
    return { valid: false, error: "Message cannot be empty" };
  }

  if (message.length > 65536) {
    return { valid: false, error: "Message too long (max 65536 characters)" };
  }

  return { valid: true };
};

