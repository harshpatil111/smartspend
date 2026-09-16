# 🔧 Fix: Node.js Version Error

## ❌ The Problem

You're getting this error:
```
You are using Node.js 18.16.1. Vite requires Node.js version 20.19+ or 22.12+.
```

## ✅ Solution: Two Options

### Option 1: Upgrade Node.js (Recommended)

**Step 1: Download Node.js 20 or 22**
- Go to: https://nodejs.org/
- Download **Node.js 20 LTS** or **Node.js 22 LTS**
- Install it (it will replace your current version)

**Step 2: Verify Installation**
```powershell
node --version
# Should show: v20.x.x or v22.x.x
```

**Step 3: Reinstall Dependencies**
```powershell
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

---

### Option 2: Use Vite 4 (Works with Node 18)

I've already updated your `package.json` to use Vite 4 which works with Node 18.

**Just run:**
```powershell
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

---

## 🎯 Quick Fix (Recommended)

Since I've already updated the package.json, just run:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

This should work with your current Node.js 18.16.1!

---

## ✅ Verification

After running `npm install`, you should see:
- No errors about Node.js version
- Vite 4.x installed (not 5.x)
- `npm run dev` starts successfully

---

**Try Option 2 first (it's already fixed in package.json)!**

