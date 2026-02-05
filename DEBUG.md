# Debugging Guide - User Not Saving to MongoDB

## Steps to Debug:

1. **Check Backend Server Console**
   - Look for error messages when submitting the form
   - Check if MongoDB is connected
   - Look for "Creating user with data:" log
   - Look for "User saved successfully:" log

2. **Check Browser Console (F12)**
   - Open Developer Tools (F12)
   - Go to Console tab
   - Look for "Sending user data to server:" log
   - Look for "Server response:" log
   - Check for any red error messages

3. **Check MongoDB Connection**
   - Make sure MongoDB is running
   - Check backend console for "Connected to MongoDB" message
   - If not connected, start MongoDB service

4. **Test API Directly**
   - Open browser and go to: http://localhost:5000/api/health
   - Should see: {"status":"OK","message":"Server is running"}

5. **Check Network Tab**
   - Open Developer Tools (F12)
   - Go to Network tab
   - Submit the form
   - Look for POST request to /api/users
   - Check the request payload and response

## Common Issues:

1. **MongoDB not running**
   - Start MongoDB service
   - Check connection string in server.js

2. **Validation errors**
   - Check console for validation error messages
   - Make sure all required fields are filled

3. **Email already exists**
   - Try a different email address
   - Check MongoDB for existing users

4. **CORS errors**
   - Make sure backend server is running
   - Check API_URL in frontend/script.js matches backend URL
