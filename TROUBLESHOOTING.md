# Troubleshooting: Batch File Not Working

## If double-clicking `run-server.bat` does nothing:

### Solution 1: Run from Command Prompt
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to the folder:
   ```
   cd "C:\Users\1234\Desktop\NEW P"
   ```
4. Run the batch file:
   ```
   run-server.bat
   ```

### Solution 2: Right-click and Run as Administrator
1. Right-click `run-server.bat`
2. Select "Run as administrator"
3. Click "Yes" if prompted

### Solution 3: Use PowerShell Script
1. Right-click `start-server.ps1`
2. Select "Run with PowerShell"
3. If you get an execution policy error, run this first:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

### Solution 4: Test Node.js First
1. Double-click `test-node.bat` to check if Node.js is working
2. If it shows errors, Node.js might not be installed correctly

### Solution 5: Manual Command
Open PowerShell and run:
```powershell
cd "C:\Users\1234\Desktop\NEW P\backend"
& "C:\Program Files\nodejs\node.exe" server.js
```

## Common Issues:

**Issue:** Window closes immediately
- **Fix:** The batch file now has `pause` at the end to keep it open

**Issue:** "Node.js not found"
- **Fix:** Install Node.js from https://nodejs.org/ or check the path

**Issue:** Windows blocks the file
- **Fix:** Right-click → Properties → Unblock → OK

**Issue:** Antivirus blocking
- **Fix:** Add exception for the folder in your antivirus

## Quick Test:
Run `test-node.bat` first to verify everything is set up correctly!
