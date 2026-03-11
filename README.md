# WhatsApp Messaging API

A RESTful API for sending WhatsApp messages using WhatsApp Web and Node.js.

## Features

- Send WhatsApp messages via REST API
- Real-time QR code generation for authentication (via WebSocket)
- API key authentication
- Rate limiting
- Message queuing system
- Phone number validation
- Connection status monitoring

## Prerequisites

- Node.js (v14 or higher)
- Google Chrome browser
- WhatsApp account (for scanning QR code)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd whatsapp
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

## Configuration

Edit the `.env` file with your settings:

```env
# Server Configuration
PORT=3000

# API Security (optional - leave empty to disable)
API_KEY=your-secure-api-key-here
```

### Configuration Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port number | 3000 |
| API_KEY | API key for authentication (optional) | - |

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## First Time Setup

1. Start the server:
```bash
npm start
```

2. The server will start and emit a QR code via WebSocket.

3. Connect to the WebSocket at `ws://localhost:3000` to receive the QR code.

4. Scan the QR code with your WhatsApp app (WhatsApp > Settings > Linked Devices > Link Device).

5. Once authenticated, the connection status will change to "ready".

## API Documentation

### Authentication

All API requests require an `X-API-KEY` header if API_KEY is configured in `.env`:

```bash
curl -X GET http://localhost:3000/api/messages/status \
  -H "X-API-KEY: your-secure-api-key-here"
```

### Endpoints

#### Get Connection Status

Check if WhatsApp is connected and get the authenticated user info.

```bash
GET /api/messages/status
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "connected",
    "user": "1234567890",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Send Message

Send a WhatsApp message to a phone number.

```bash
POST /api/messages/send
Content-Type: application/json
```

**Request Body:**
```json
{
  "phone": "1234567890",
  "message": "Hello, World!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message queued for sending",
  "data": {
    "messageId": "false_1234567890@c.us_ABC123XYZ",
    "phone": "1234567890@c.us",
    "status": "sent",
    "timestamp": 1704067200000
  }
}
```

**Example with cURL:**
```bash
curl -X POST http://localhost:3000/api/messages/send \
  -H "Content-Type: application/json" \
  -H "X-API-KEY: your-secure-api-key-here" \
  -d '{"phone": "1234567890", "message": "Hello from API!"}'
```

### Error Responses

**400 Bad Request** - Invalid phone number or message
```json
{
  "success": false,
  "error": "Validation failed",
  "message": "Phone number is required"
}
```

**401 Unauthorized** - Missing API key
```json
{
  "success": false,
  "error": "API key required",
  "message": "Please provide X-API-KEY header"
}
```

**403 Forbidden** - Invalid API key
```json
{
  "success": false,
  "error": "Invalid API key"
}
```

**503 Service Unavailable** - WhatsApp not connected
```json
{
  "success": false,
  "error": "Service unavailable",
  "message": "WhatsApp client is not ready. Please scan QR code first."
}
```

## WebSocket Events

Connect to the server using Socket.io to receive real-time updates:

```javascript
const socket = io('http://localhost:3000');

socket.on('qr', (qrCode) => {
  // QR code image data URL - display in img tag
  console.log('QR Code received:', qrCode);
});

socket.on('ready', (message) => {
  // WhatsApp connected successfully
  console.log('WhatsApp Ready:', message);
});
```

### Events

| Event | Description |
|-------|-------------|
| `qr` | Emitted when QR code is needed for authentication |
| `ready` | Emitted when WhatsApp client is connected and ready |

## Project Structure

```
whatsapp/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── config/
│   │   └── whatsappClient.js  # WhatsApp client configuration
│   ├── controllers/
│   │   └── messageController.js # Request handlers
│   ├── middleware/
│   │   ├── apiAuth.js         # API key authentication
│   │   ├── errorHandler.js    # Error handling
│   │   └── rateLimiter.js     # Rate limiting
│   ├── routes/
│   │   └── messageRoutes.js   # API routes
│   ├── services/
│   │   ├── queueService.js    # Message queue
│   │   └── whatsappService.js # WhatsApp sending logic
│   ├── sockets/
│   │   └── socketHandler.js   # WebSocket handlers
│   └── utils/
│       ├── logger.js          # Winston logger
│       └── phoneValidator.js  # Phone number validation
├── server.js                  # Server entry point
├── package.json               # Dependencies
└── README.md                  # This file
```

## Troubleshooting

### QR Code Not Generating

- Make sure Chrome is installed at the default path or update the path in `src/config/whatsappClient.js`
- Check if any WhatsApp session already exists

### Messages Not Sending

- Ensure WhatsApp is connected (check `/api/messages/status`)
- Verify the phone number is valid (include country code without +)
- Check logs in `app.log` for errors

### Rate Limiting

- Default rate limit: 30 requests per minute
- Adjust in `src/middleware/rateLimiter.js` if needed

### Session Persistence

- The session is stored locally in `.wwebjs_auth/`
- Delete this folder to reset authentication

## License

ISC

