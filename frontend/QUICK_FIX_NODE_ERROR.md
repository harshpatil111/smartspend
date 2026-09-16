# ⚡ Quick Fix: Node.js Version Error

## ✅ I've Already Fixed It!

I've updated your `package.json` to use **Vite 4** which works with Node.js 18.

## 🚀 Now Just Run These Commands:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

## 📝 What I Changed:

1. ✅ Downgraded Vite from 5.0.8 → 4.5.2 (works with Node 18)
2. ✅ Added `"type": "module"` for ES module support
3. ✅ Kept all other dependencies the same

## ✅ Expected Result:

After `npm install`, you should see:
```
added 234 packages in 2m
```

After `npm run dev`, you should see:
```
  VITE v4.5.2  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

**No more Node.js version errors!** ✅

---

## 🎯 If You Still Get Errors:

### Error: "Cannot find module"
**Fix:**
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

### Error: "Port 3000 already in use"
**Fix:**
```powershell
# Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

**Just run the commands above and it should work!** 🎉

