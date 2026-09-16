# 🔧 Fix: "File Not Found" Error

## ❌ Problem

When you visit URLs like:
- http://localhost:3000/login
- http://localhost:3000/expenses
- etc.

You get "File Not Found" or "404" error.

## ✅ Solution

This happens when the **Vite dev server is not running** or you're accessing the wrong URL.

### Step 1: Make Sure You're in the Frontend Directory

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
```

### Step 2: Verify Files Exist

```powershell
# Check these files exist:
dir index.html
dir src\main.jsx
dir vite.config.js
dir package.json
```

All should exist!

### Step 3: Install Dependencies (If Not Done)

```powershell
npm install
```

**Wait for it to finish** (2-3 minutes)

### Step 4: Start the Dev Server

```powershell
npm run dev
```

**You should see:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 5: Open the CORRECT URL

**✅ CORRECT:**
```
http://localhost:3000
```

**❌ WRONG:**
```
http://localhost:8000  (This is the backend!)
http://127.0.0.1:3000/api  (This will show directory)
```

## 🎯 Important Notes

### 1. Vite Dev Server Must Be Running

The "file not found" error means the Vite dev server is **NOT running**.

**Check:**
- Is the terminal showing "VITE ready"?
- Is the terminal still open?
- Did you stop the server (Ctrl+C)?

**Fix:**
```powershell
npm run dev
```

### 2. Use the Root URL First

**Start with:**
```
http://localhost:3000
```

This will automatically redirect to `/login` if not authenticated.

### 3. React Router Handles Routes

Once the dev server is running, React Router handles all routes:
- `/login` → Login page
- `/expenses` → Expenses page
- etc.

**You don't need separate files for each route!**

## 🔍 Troubleshooting

### Issue 1: "Cannot GET /login"

**Cause:** Dev server not running

**Fix:**
```powershell
npm run dev
```

### Issue 2: Port 3000 Already in Use

**Fix:**
```powershell
# Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in vite.config.js
```

### Issue 3: Still Getting 404

**Check:**
1. Is `npm run dev` running?
2. Are you opening http://localhost:3000 (not 8000)?
3. Check browser console (F12) for errors

**Fix:**
```powershell
# Stop server (Ctrl+C)
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

## ✅ Verification

### Test 1: Check Dev Server

Run:
```powershell
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### Test 2: Open Browser

Open: http://localhost:3000

**You should see:**
- ✅ Login page (if not logged in)
- ✅ Dashboard (if logged in)
- ✅ Styled UI with colors

**You should NOT see:**
- ❌ "File Not Found"
- ❌ Directory listing
- ❌ Plain HTML

### Test 3: Check Network Tab

1. Open browser DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Look for:
   - `index.html` → Status 200 ✅
   - `main.jsx` → Status 200 ✅
   - No 404 errors ✅

## 📋 Complete Setup Checklist

- [ ] In `frontend` directory
- [ ] `npm install` completed (no errors)
- [ ] `npm run dev` is running
- [ ] Terminal shows "VITE ready"
- [ ] Opening http://localhost:3000
- [ ] See login page (not "file not found")
- [ ] CSS is loading (styled page)

## 🚀 Quick Fix Command

If nothing works, run this:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

Then open: http://localhost:3000

---

## 💡 Remember

**The Vite dev server MUST be running for the app to work!**

- ✅ Terminal shows "VITE ready" → Server is running
- ❌ No terminal output → Server is NOT running

**Always keep the terminal open while using the app!**

---

**Need more help?** Check `TROUBLESHOOTING.md`

