# How to Run npm Commands

## Quick Fix for Current Terminal Session

**Copy and paste this into your PowerShell terminal:**

```powershell
$env:PATH += ";C:\Program Files\nodejs"
```

After running this, `npm` and `node` commands will work in that terminal session.

## Or Use the Script

**Run this command:**
```powershell
. .\enable-npm.ps1
```

## Then You Can Use:

```powershell
# Check versions
npm --version
node --version

# Start the backend server
cd backend
npm start
# or
node server.js
```

## Permanent Solution (Do This Once)

To make npm work in ALL terminals permanently:

1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Click "Advanced" tab → "Environment Variables"
3. Under "System variables", find "Path" → Click "Edit"
4. Click "New" → Type: `C:\Program Files\nodejs`
5. Click OK on all dialogs
6. **Close and reopen your terminal**

After this, npm will work everywhere without any setup!

## Alternative: Use Batch Files

If you don't want to fix PATH, just use:
- **`run-server.bat`** - Double-click to start server
- **`open-site.bat`** - Double-click to open website

These work without needing npm in PATH!
