# Environment Variable Documentation

This document describes all environment variables used in the WhatsApp application.

## Environment Variables

| Variable | Description | Required | Default | Example |
|----------|-------------|----------|---------|---------|
| `PORT` | The port number for the Express server to listen on | Yes | `3000` | `8080` |
| `API_KEY` | API key for authenticating requests | No* | None | `your-secret-api-key` |
| `NODE_ENV` | Application environment mode | No | `development` | `production` |

*Note: API_KEY is optional in development mode but required in production.

---

## Detailed Description

### PORT
The port on which the HTTP server will run.

```bash
# Example
PORT=3000
PORT=8080
PORT=5000
```

### API_KEY
Used for API authentication. When set, all API requests must include the `X-API-KEY` header.

```bash
# Example
API_KEY=your-secret-key-here
```

**Usage in requests:**
```javascript
fetch('http://localhost:3000/api/messages', {
  headers: {
    'X-API-KEY': 'your-secret-key-here'
  }
})
```

In development mode (`NODE_ENV=development`), if `API_KEY` is not set, authentication is skipped. In production mode, the API key is required.

### NODE_ENV
Sets the application environment. Affects error handling and logging behavior.

```bash
# Development (more verbose errors)
NODE_ENV=development

# Production (secure error messages)
NODE_ENV=production
```

**Behavior by environment:**
- **development**: Full error messages and stack traces are returned in API responses
- **production**: Generic error messages are returned for security reasons

---

## Setting Up Environment Variables

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file with your values:
   ```
   PORT=3000
   API_KEY=your-secret-api-key
   NODE_ENV=development
   ```

3. The application uses `dotenv` to automatically load these variables at startup.

## Quick Start

Copy the example environment file to get started quickly:

```bash
cp .env.example .env
```

The default values in `.env.example` are configured for local development.

