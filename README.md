# Paytm Clone (Simple Signup App)

This is a simple full-stack application with a React frontend and an Express/MongoDB backend, featuring a user signup flow.

## Tech Stack

- **Frontend**: React, Vite, Axios
- **Backend**: Node.js, Express, CORS
- **Database**: MongoDB (via Mongoose)
- **Validation**: Zod

## Project Structure

```
/
├── backend/         # Express server and database logic
│   ├── db.js       # MongoDB connection and schema
│   ├── index.js    # Server entry point and routes
│   └── types.js    # Zod validation schemas
└── frontend/        # React application
    └── src/
        └── App.jsx # Main signup component
```

## Setup Instructions

### 1. Backend Setup

The backend handles API requests and connects to MongoDB.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   node index.js
   ```
   The server will start on `http://localhost:3000`.

### 2. Frontend Setup

The frontend is a React app built with Vite.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

## API Endpoints

### POST `/signup`
Creates a new user account.

**Request Body:**
```json
{
  "username": "example_user",
  "password": "secure_password"
}
```

**Response:**
- Success: `{ "msg": "data senttt yay" }`
- Error: `{ "msg": "data not sent" }`
