# MMM2 - Basic Node.js Express Project

A basic Node.js project with Express framework for building REST APIs.

## Features

- Express.js server with basic routing
- CORS support for cross-origin requests
- Environment variable configuration
- Basic API endpoints
- Error handling middleware
- Health check endpoint

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment configuration:
```bash
# Copy config.env to .env (if you want to use .env)
cp config.env .env
```

3. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

- `GET /` - Welcome message and server status
- `GET /health` - Health check endpoint
- `GET /api/items` - Get all items
- `POST /api/items` - Create a new item

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (default: development)

## Project Structure

```
mmm2/
├── index.js           # Main server file
├── routes/            # Route definitions
│   ├── index.js       # Main routes (/, /health)
│   └── items.js       # Items API routes
├── package.json       # Project dependencies and scripts
├── config.env         # Environment configuration
└── README.md          # Project documentation
```

## Development

The project uses nodemon for development, which automatically restarts the server when files change.

## License

ISC
