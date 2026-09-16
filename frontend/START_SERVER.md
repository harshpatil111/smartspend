# 🚀 How to Start the Server (Fix "File Not Found")

## ⚠️ The Problem

You're getting "File Not Found" because **the Vite dev server is NOT running**.

## ✅ The Solution (3 Simple Steps)

### Step 1: Open PowerShell

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
```

### Step 2: Start the Server

```powershell
npm run dev
```

**Wait for this output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

### Step 3: Open Browser

**Click or copy this URL:**
```
http://localhost:3000
```

## ✅ What You Should See

When you open http://localhost:3000:

- ✅ **Login page** with purple gradient background
- ✅ **Styled form** with icons
- ✅ **Beautiful buttons**

**NOT:**
- ❌ "File Not Found"
- ❌ "404 Not Found"
- ❌ Directory listing

## 🔍 Important Checks

### ✅ Server is Running If:
- Terminal shows "VITE ready"
- Terminal shows "Local: http://localhost:3000/"
- Terminal is still open and showing output

### ❌ Server is NOT Running If:
- Terminal is closed
- Terminal shows no output
- You see "file not found" in browser

## 🎯 All URLs Work When Server is Running

Once `npm run dev` is running, ALL these URLs work:

| URL | What You See |
|-----|--------------|
| http://localhost:3000 | Login page (or Dashboard if logged in) |
| http://localhost:3000/login | Login page |
| http://localhost:3000/register | Register page |
| http://localhost:3000/expenses | Expenses page |
| http://localhost:3000/budgets | Budgets page |
| http://localhost:3000/ai-insights | AI Insights page |
| http://localhost:3000/reports | Reports page |
| http://localhost:3000/profile | Profile page |

## ⚠️ Common Mistakes

### Mistake 1: Opening Backend URL
```
❌ http://localhost:8000  (This is the backend!)
✅ http://localhost:3000  (This is the frontend!)
```

### Mistake 2: Server Not Running
```
❌ Just opening browser without running npm run dev
✅ Run npm run dev FIRST, then open browser
```

### Mistake 3: Closing Terminal
```
❌ Closing the terminal (this stops the server!)
✅ Keep terminal open while using the app
```

## 🔧 If Still Not Working

### Quick Fix:
```powershell
# 1. Stop server (Ctrl+C if running)
# 2. Clean install
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Check These:
1. ✅ Are you in the `frontend` folder?
2. ✅ Did you run `npm install`?
3. ✅ Is `npm run dev` showing "VITE ready"?
4. ✅ Are you opening http://localhost:3000 (not 8000)?
5. ✅ Is the terminal still open?

## 📝 Remember

**The dev server MUST be running for the app to work!**

- Keep the terminal open
- Don't close it while using the app
- If you close it, restart with `npm run dev`

---

**That's it! Run `npm run dev` and open http://localhost:3000** 🎉

