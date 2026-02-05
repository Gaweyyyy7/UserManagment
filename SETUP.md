# Quick Setup Guide

## If Node.js is NOT installed:

1. **Download and Install Node.js:**
   - Visit: https://nodejs.org/
   - Download the LTS version
   - Run the installer
   - Restart your terminal/PowerShell after installation

2. **Verify Installation:**
   ```bash
   node --version
   npm --version
   ```

## Installation Steps:

1. **Install Dependencies:**
   - Double-click `install-dependencies.bat` OR
   - Run in terminal: `cd backend && npm install`

2. **Start MongoDB:**
   - Make sure MongoDB is running
   - Default: `mongodb://localhost:27017`
   - Or use MongoDB Atlas (free cloud option)

3. **Start Backend Server:**
   - Double-click `start-backend.bat` OR
   - Run in terminal: `cd backend && npm start` OR
   - Run: `cd backend && node server.js`

4. **Open Frontend:**
   - Double-click `frontend/index.html` to open in your browser
   - The backend should be running on http://localhost:5000

## Troubleshooting:

- **"npm is not recognized"**: Node.js is not installed or not in PATH. Install Node.js and restart terminal.
- **"Cannot connect to MongoDB"**: Make sure MongoDB is running or update connection string in `backend/server.js`
- **Port 5000 already in use**: Change the port in `backend/server.js` or stop the process using port 5000
