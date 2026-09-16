# 🔧 Troubleshooting Guide

## ❌ Problem: Seeing Directory Listing Instead of React App

If you see a file directory listing when running `npm run dev`, follow these steps:

### Step 1: Verify You're in the Right Directory

```powershell
# Make sure you're in the frontend folder
cd C:\Users\Hp\smartspend-backend\frontend
pwd  # Should show: ...\smartspend-backend\frontend
```

### Step 2: Check if Dependencies are Installed

```powershell
# Check if node_modules exists
dir node_modules
```

**If node_modules doesn't exist or is empty:**
```powershell
npm install
```

### Step 3: Verify Vite is Installed

```powershell
npm list vite
```

**If not installed:**
```powershell
npm install vite @vitejs/plugin-react --save-dev
```

### Step 4: Clear Cache and Reinstall

```powershell
# Stop the server (Ctrl+C if running)
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Step 5: Start Dev Server Correctly

```powershell
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 6: Open the Correct URL

**DO NOT** open:
- ❌ http://localhost:8000 (This is the backend)
- ❌ http://localhost:3000/api (This will show directory)

**DO** open:
- ✅ http://localhost:3000 (Frontend React app)
- ✅ http://localhost:3000/login (Login page)

---

## ❌ Problem: "Cannot find module" Errors

### Solution:
```powershell
npm install
```

If that doesn't work:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

---

## ❌ Problem: Port 3000 Already in Use

### Solution 1: Kill the Process
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Solution 2: Change Port
Edit `vite.config.js`:
```js
server: {
  port: 3001, // Change to any available port
}
```

---

## ❌ Problem: CSS Not Loading / No Styling

### Check 1: Verify Tailwind is Installed
```powershell
npm list tailwindcss
```

### Check 2: Verify Config Files Exist
```powershell
dir postcss.config.js
dir tailwind.config.js
dir src\index.css
```

All three should exist!

### Check 3: Verify index.css Has Tailwind Directives
Open `src/index.css` - first 3 lines should be:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Solution: Reinstall
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

---

## ❌ Problem: "Module not found: Can't resolve 'xxx'"

### Common Missing Modules:
```powershell
npm install react react-dom
npm install react-router-dom
npm install axios
npm install recharts
npm install lucide-react
npm install date-fns
```

Or install all at once:
```powershell
npm install
```

---

## ❌ Problem: API Connection Errors

### Check 1: Backend is Running
```powershell
# In a separate terminal, start backend
cd C:\Users\Hp\smartspend-backend\smartspend
python manage.py runserver
```

Backend should be running on http://localhost:8000

### Check 2: CORS Configuration
Make sure `django-cors-headers` is installed in backend:
```bash
pip install django-cors-headers
```

### Check 3: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for CORS errors
4. Check Network tab for failed requests

---

## ❌ Problem: Blank White Screen

### Check Browser Console
1. Press F12
2. Check Console for errors
3. Check Network tab for failed file loads

### Common Causes:
1. **JavaScript Error** - Check console for red errors
2. **Missing Dependencies** - Run `npm install`
3. **Build Error** - Check terminal for errors

### Solution:
```powershell
# Clean install
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

---

## ❌ Problem: "npm is not recognized"

### Solution:
1. Install Node.js from https://nodejs.org/
2. Restart PowerShell/Command Prompt
3. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

---

## ✅ Verification Checklist

Before reporting issues, verify:

- [ ] Node.js is installed (`node --version`)
- [ ] npm is installed (`npm --version`)
- [ ] You're in the `frontend` directory
- [ ] `node_modules` folder exists
- [ ] `package.json` exists
- [ ] `vite.config.js` exists
- [ ] `postcss.config.js` exists
- [ ] `tailwind.config.js` exists
- [ ] `src/index.css` exists with Tailwind directives
- [ ] Backend is running on port 8000
- [ ] Frontend is running on port 3000
- [ ] Browser console has no errors
- [ ] Network tab shows all files loading (200 status)

---

## 🆘 Still Having Issues?

1. **Check Terminal Output:**
   - Look for error messages
   - Copy the full error message

2. **Check Browser Console:**
   - Press F12
   - Check Console tab for errors
   - Check Network tab for failed requests

3. **Verify File Structure:**
   ```
   frontend/
   ├── src/
   │   ├── main.jsx
   │   ├── App.jsx
   │   ├── index.css
   │   └── ...
   ├── index.html
   ├── package.json
   ├── vite.config.js
   ├── postcss.config.js
   └── tailwind.config.js
   ```

4. **Try Clean Install:**
   ```powershell
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   npm run dev
   ```

---

## 📞 Quick Test

Run this command sequence:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
npm install
npm run dev
```

Then open http://localhost:3000/login

**You should see:**
- ✅ Purple gradient background
- ✅ White card with rounded corners
- ✅ Styled form with icons
- ✅ Gradient buttons

If you see this, **everything is working!** ✅

---

**Need more help?** Check the main README.md or QUICK_START.md

