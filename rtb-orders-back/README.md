# RTB House - Orders Backend

Developer: Pedro Ribeiro

This backend was created for the Technical Solutions Engineer app development test.

## Technologies

- Node.js
- Express
- Jest

## Backend features

- Express API
- JSON files used as persistence layer
- Orders enriched with seller information
- Pre-formatted currency values in PLN
- Order date parsed from the order ID
- Seller total summary endpoint
- Dynamic info endpoint rendered from README.md
- Basic error handling middleware
- Environment variables support

## Project structure

```txt
src/
  controllers/
  data/
  middlewares/
  repositories/
  routes/
  services/
  app.js
  server.js
tests/
```

## Environment variables

Create a `.env` file in the project root:

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

## How to run the backend

```bash
cd rtb-orders-back
npm install
npm run dev
```

The backend will run on:

```txt
http://localhost:3000
```

## API endpoints

```txt
GET /api/health
GET /api/orders
GET /api/orders/summary
GET /api/info
```

## Running tests

```bash
npm test
```

## Notes

The original JSON files were used as the persistence layer and were not modified.
