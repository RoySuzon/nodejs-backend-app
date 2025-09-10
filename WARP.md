# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Architecture Overview

This is a Node.js backend application built with Express.js, Prisma ORM, and PostgreSQL database with Docker containerization support. The application follows a simple structure suitable for APIs and microservices with database integration.

**Key Architecture Characteristics:**
- Express.js server with Prisma ORM for database operations
- PostgreSQL database with Prisma schema management
- RESTful API design with JSON responses and error handling
- Docker Compose setup for development with database
- Environment-based configuration via dotenv
- CORS-enabled for cross-origin requests
- Graceful shutdown with proper database connection cleanup

## Common Development Commands

### Local Development
```bash
# Install dependencies
npm install

# Start development server with hot reloading
npm run dev

# Start production server
npm start
```

### Database Operations
```bash
# Generate Prisma client after schema changes
npm run db:generate

# Push schema changes to database (development)
npm run db:push

# Create and run migrations
npm run db:migrate

# Deploy migrations (production)
npm run db:migrate:deploy

# Seed database with sample data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio

# Reset database (development only)
npm run db:reset
```

### Docker Development
```bash
# Run with Docker Compose (recommended for development)
docker compose up

# Run in background
docker compose up -d

# Rebuild and run
docker compose up --build

# Stop all services
docker compose down

# Individual container builds
docker build -t nodejs-backend-app .
docker build -f Dockerfile.dev -t nodejs-backend-app:dev .
```

### Testing and Quality
Currently no tests are implemented. The `npm test` command will exit with an error. When adding tests:
- Use Jest or Mocha for unit testing
- Test API endpoints using supertest
- Add integration tests for Docker container health

## Development Guidelines

### Adding New Routes
All routes are defined in `server.js`. Follow the existing pattern:
- Place route handlers after middleware setup (line 13+)
- Use consistent JSON response format with timestamps
- Follow REST conventions for endpoint naming (`/api/resource`)

### Environment Configuration
- Create `.env` file in root directory for local development
- Key variables: `PORT`, `NODE_ENV`, `DATABASE_URL`
- Database connection examples are provided in `.env` file
- Use different DATABASE_URL formats for local, Docker, and cloud deployments

### Docker Considerations
- The application uses Node.js 18 Alpine image for minimal size
- Runs as non-root user (nodejs:nodejs) for security
- Health check endpoint at `/api/health` is required for container orchestration
- Build process uses `npm ci --only=production` for optimized dependencies

### Error Handling
The application includes:
- Global error handler middleware (catches unhandled errors)
- 404 handler for undefined routes
- Consistent error response format with JSON

## API Endpoints

- `GET /` - API status and version information
- `GET /api/health` - Health check with uptime metrics
- `GET /api/users` - Get all users from database
- `POST /api/users` - Create a new user (requires: email, optional: name)
- `GET /api/users/:id` - Get a specific user by ID

## Key Files

- `server.js` - Main application entry point with API routes and Prisma integration
- `lib/prisma.js` - Prisma client singleton for database connections
- `prisma/schema.prisma` - Database schema definition
- `prisma/seed.js` - Database seeding script
- `healthcheck.js` - Docker health check script
- `docker-compose.yml` - Development environment with PostgreSQL
- `Dockerfile` - Production container configuration
- `Dockerfile.dev` - Development container configuration with volume mounting
- `package.json` - Dependencies and npm scripts including Prisma commands

## Database Schema Management

### Making Schema Changes
1. Update `prisma/schema.prisma` with new models or fields
2. Run `npm run db:generate` to update Prisma client
3. For development: Run `npm run db:push` to apply changes
4. For production: Create migration with `npm run db:migrate`

### Adding New Models
Follow the existing User model pattern in `schema.prisma`:
- Use proper field types and constraints
- Add `@@map()` for custom table names
- Include `createdAt` and `updatedAt` timestamps
- Add indexes for frequently queried fields

## Adding Features

When extending this application:
1. **New Models**: Add to Prisma schema, generate client, create API endpoints
2. **Authentication**: Implement JWT middleware before protected routes
3. **Validation**: Use express-validator or zod for request validation
4. **Logging**: Add structured logging (winston/pino) to replace console.log
5. **Testing**: Create `test/` directory, add Jest, use `@prisma/client` for test database
6. **Relations**: Define Prisma relations between models for complex queries
