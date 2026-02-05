# User Management System

A full-stack web application for user registration and management.

## Prerequisites

1. **Node.js and npm** - Download and install from [nodejs.org](https://nodejs.org/)
2. **MongoDB** - Download and install from [mongodb.com](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)

## Installation

1. Install Node.js dependencies:
   ```bash
   cd backend
   npm install
   ```

## Running the Application

### Step 1: Start MongoDB

Make sure MongoDB is running on your system:
- If installed locally: MongoDB should be running on `localhost:27017`
- Or update the connection string in `backend/server.js` if using MongoDB Atlas

### Step 2: Start the Backend Server

```bash
cd backend
node server.js
```

The server will start on `http://localhost:5000`

### Step 3: Open the Frontend

Open `frontend/index.html` in your web browser, or use a local server:

**Option A: Direct file**
- Simply double-click `frontend/index.html` or open it in your browser

**Option B: Using Python (if installed)**
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser

**Option C: Using Node.js http-server**
```bash
npm install -g http-server
http-server
```
Then open the URL shown in the terminal

## Features

- ✅ User sign-up form with all required fields
- ✅ Success notification on registration
- ✅ View all registered users
- ✅ Edit user details
- ✅ Visual indicator for updated users
- ✅ Delete users
- ✅ Responsive design

## API Endpoints

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get a single user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user
