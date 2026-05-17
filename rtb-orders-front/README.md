# RTB House - Orders Frontend

Developer: Pedro Ribeiro

This frontend was created for the Technical Solutions Engineer app development test.

## Technologies

- Vue.js
- Vite
- Vue Router
- Axios

## Features

- Orders table
- Seller summary cards
- Search filter
- Seller filter
- Country filter
- Column sorting
- Country emoji flags
- Retargeting insight modal
- Responsive layout
- Info page rendered dynamically from backend markdown

## Environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000/api
```

## How to run the frontend

```bash
cd rtb-orders-front
npm install
npm run dev
```

The frontend will run on:

```txt
http://localhost:5173
```

## Notes

This project consumes data from the Express backend API.
Make sure the backend server is running before starting the frontend.
