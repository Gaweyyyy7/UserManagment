# Quick Start Guide

## To Run the Site:

### Option 1: Use the Batch Files (Easiest)
1. **Double-click `run-server.bat`** - This will start the backend server
2. **Double-click `open-site.bat`** - This will open the website in your browser

### Option 2: Use PowerShell Script
1. Right-click `run-server.ps1` → Run with PowerShell
2. Then open `frontend/index.html` in your browser

### Option 3: Manual Commands
If you want to run commands manually, use the full path:

```powershell
# Add Node.js to PATH for this session
$env:PATH += ";C:\Program Files\nodejs"

# Then you can use npm/node normally
cd backend
npm start
# or
node server.js
```

## Fix npm Not Recognized (Permanent Solution)

To permanently add Node.js to your PATH:

1. Press `Win + X` and select "System"
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Under "System variables", find "Path" and click "Edit"
5. Click "New" and add: `C:\Program Files\nodejs`
6. Click OK on all dialogs
7. **Restart your terminal/PowerShell**

After restarting, `npm` and `node` commands will work everywhere!
