# Windows Setup Guide - Frontend

## 🚀 Step-by-Step Setup

### Step 1: Open PowerShell or Command Prompt

Navigate to the frontend directory:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
```

### Step 2: Install Dependencies

```powershell
npm install
```

**This will install:**
- React, React DOM
- Tailwind CSS (for styling)
- PostCSS, Autoprefixer
- Recharts (for charts)
- Lucide React (for icons)
- Axios (for API calls)
- Vite (build tool)

**Expected output:**
```
added 234 packages in 2m
```

### Step 3: Start Development Server

```powershell
npm run dev
```

**Expected output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 4: Open in Browser

**Click on the URL or copy-paste in browser:**
```
http://localhost:3000
```

## 🎨 Verify CSS is Loading

### Visual Check:
1. Open http://localhost:3000/login
2. You should see:
   - ✅ Purple gradient background
   - ✅ White rounded card
   - ✅ Styled input fields with icons
   - ✅ Gradient buttons (blue to purple)
   - ✅ Proper spacing and typography

### If CSS is NOT loading (plain HTML):
1. **Stop the server** (Ctrl+C)
2. **Delete node_modules and reinstall:**
   ```powershell
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   ```
3. **Restart server:**
   ```powershell
   npm run dev
   ```

## 🔍 Debug CSS Issues

### Check Browser Console:
1. Open browser (Chrome/Edge)
2. Press **F12** to open Developer Tools
3. Go to **Console** tab
4. Look for any red errors

### Check Network Tab:
1. In Developer Tools, go to **Network** tab
2. Refresh page (F5)
3. Look for `index.css` file
4. Should show status **200** (success)

### Check if files exist:
```powershell
# In frontend directory, run:
dir src\index.css
dir postcss.config.js
dir tailwind.config.js
```

All three files should exist!

## 📍 All Preview URLs

After starting the server, you can access:

| Page | URL |
|------|-----|
| **Login** | http://localhost:3000/login |
| **Register** | http://localhost:3000/register |
| **Dashboard** | http://localhost:3000/ |
| **Expenses** | http://localhost:3000/expenses |
| **Budgets** | http://localhost:3000/budgets |
| **AI Insights** | http://localhost:3000/ai-insights |
| **Reports** | http://localhost:3000/reports |
| **Profile** | http://localhost:3000/profile |

## ⚠️ Common Issues

### Issue 1: Port 3000 already in use
**Error:** `Port 3000 is already in use`

**Solution:**
1. Find and close the process using port 3000
2. Or change port in `vite.config.js`:
   ```js
   server: {
     port: 3001, // Change this
   }
   ```

### Issue 2: npm command not found
**Error:** `'npm' is not recognized`

**Solution:**
- Install Node.js from https://nodejs.org/
- Restart PowerShell after installation

### Issue 3: CSS not loading
**Symptom:** Plain HTML, no styling

**Solution:**
```powershell
# 1. Stop server (Ctrl+C)
# 2. Clean install
Remove-Item -Recurse -Force node_modules
npm install
# 3. Restart
npm run dev
```

### Issue 4: Module not found errors
**Error:** `Cannot find module 'xxx'`

**Solution:**
```powershell
npm install
```

## ✅ Quick Test

Run this command to verify everything is set up:

```powershell
npm run dev
```

Then open http://localhost:3000/login

**You should see:**
- Beautiful purple gradient background
- White card with shadow
- Styled form with icons
- Gradient buttons

If you see this, **CSS is working!** ✅

## 🎯 Test Credentials

Use these to login:
```
Email: test@gmail.com
Password: test1234
```

## 📞 Need Help?

1. Check browser console (F12)
2. Check terminal for errors
3. Verify all files exist
4. Try clearing browser cache (Ctrl+Shift+Delete)

---

**Happy Coding! 🚀**

