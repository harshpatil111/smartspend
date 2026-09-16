# 🚀 START HERE - Frontend Setup

## ⚡ Quick Start (3 Commands)

Open PowerShell in the **frontend** folder and run:

```powershell
# 1. Navigate to frontend (if not already there)
cd C:\Users\Hp\smartspend-backend\frontend

# 2. Install dependencies (FIRST TIME ONLY)
npm install

# 3. Start the development server
npm run dev
```

## ✅ What You Should See

After running `npm run dev`, you'll see:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## 🌐 Open in Browser

**Click this URL or copy-paste in your browser:**
```
http://localhost:3000
```

**Or go directly to login page:**
```
http://localhost:3000/login
```

## 🎨 What You Should See

When you open http://localhost:3000/login, you should see:

✅ **Purple gradient background**
✅ **White card with rounded corners and shadow**
✅ **Styled input fields with icons (Mail, Lock)**
✅ **Beautiful gradient buttons (blue to purple)**
✅ **Proper spacing and typography**

**If you see this → CSS is working! ✅**

## ❌ If You See Directory Listing Instead

**Problem:** You're seeing a file listing instead of the React app.

**Solution:**
1. Make sure you're in the `frontend` folder
2. Make sure you ran `npm install` first
3. Make sure you're opening http://localhost:3000 (NOT port 8000)
4. Check terminal for errors

**Quick Fix:**
```powershell
# Stop server (Ctrl+C)
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

## 📋 All Available URLs

Once the server is running:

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

## 🔐 Test Credentials

```
Email: test@gmail.com
Password: test1234
```

## ⚠️ Common Issues

### Issue 1: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/

### Issue 2: Port 3000 already in use
**Solution:** 
- Kill the process using port 3000, OR
- Change port in `vite.config.js` to 3001

### Issue 3: CSS not loading
**Solution:**
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Issue 4: API connection errors
**Solution:** Make sure backend is running:
```powershell
# In another terminal
cd C:\Users\Hp\smartspend-backend\smartspend
python manage.py runserver
```

## 📚 More Help

- **Quick Setup:** See `QUICK_START.md`
- **Detailed Troubleshooting:** See `TROUBLESHOOTING.md`
- **Windows Setup:** See `SETUP_WINDOWS.md`

## ✅ Verification

Before asking for help, check:

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] In `frontend` directory
- [ ] Ran `npm install` (no errors)
- [ ] Ran `npm run dev` (server started)
- [ ] Opened http://localhost:3000
- [ ] See styled login page (not directory listing)

---

**If all checks pass but still having issues, check `TROUBLESHOOTING.md`**

---

**Happy Coding! 🎉**

