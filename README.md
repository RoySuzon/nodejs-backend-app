# Node.js Backend App

A simple Node.js backend application built with Express.js and Docker support.

## Features

- Express.js web framework
- CORS enabled
- Environment variable support with dotenv
- Health check endpoint
- Sample API endpoints
- Production-ready Dockerfile
- Development with nodemon

## Prerequisites

- Node.js (version 18 or higher)
- npm
- Docker (for containerization)

## Getting Started

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Start the production server:
   ```bash
   npm start
   ```

The server will start on port 3000 by default. You can customize the port by setting the `PORT` environment variable.

### Docker Development

1. Build the Docker image:
   ```bash
   docker build -t nodejs-backend-app .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 nodejs-backend-app
   ```

### API Endpoints

- `GET /` - Welcome message and API information
- `GET /api/health` - Health check endpoint
- `GET /api/users` - Sample users endpoint

## Environment Variables

Create a `.env` file in the root directory to customize environment variables:

```
PORT=3000
NODE_ENV=development
```

## Project Structure

```
nodejs-backend-app/
├── server.js           # Main application file
├── healthcheck.js      # Docker health check script
├── package.json        # Node.js dependencies and scripts
├── Dockerfile          # Docker configuration
├── .dockerignore       # Docker ignore file
├── .gitignore          # Git ignore file
└── README.md           # Project documentation
```

## Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests (not implemented yet)

## License

MIT
