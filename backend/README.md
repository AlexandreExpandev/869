# Calculator Backend

A Node.js backend for a simple calculator application that supports basic arithmetic operations.

## Features

- Basic arithmetic operations (addition, subtraction, multiplication, division)
- RESTful API for calculator operations
- Input validation and error handling
- Authentication for protected routes
- Calculation history tracking

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Zod for validation
- JWT for authentication

## Project Structure

```
src/
├── api/                    # API route handlers
│   ├── external/           # Public API endpoints
│   └── internal/           # Protected API endpoints
├── config/                 # Application configuration
├── constants/              # Application constants
├── instances/              # Service instances
├── middleware/             # Express middleware
├── routes/                 # Route definitions
├── services/               # Business logic
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── server.ts              # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and configure environment variables
4. Start the development server:
   ```
   npm run dev
   ```

## API Endpoints

### Public Endpoints

- `POST /api/external/calculator/calculate` - Perform a calculation

### Protected Endpoints

- `GET /api/internal/calculation-history` - Get calculation history
- `POST /api/internal/calculation-history` - Save a calculation to history

## Development

### Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm test` - Run tests
- `npm run lint` - Run linting

## License

MIT
